import "server-only";
import { randomInt } from "node:crypto";
import {
  ENDLESS_LIVES,
  ENDLESS_METER,
  LATE_GRACE_MS,
  MAX_ANSWER_LENGTH,
  READ_MS,
  ROUND_MS,
  ROUNDS_PER_DAY,
  SUGGEST_BONUS_MS,
} from "@/lib/config";
import { dayNumber } from "@/lib/day";
import type {
  GameState,
  GradeResponse,
  Mode,
  NextResponse,
  Prompt,
  RoundResult,
  SessionResponse,
} from "@/lib/types";
import { answerKey, rulebook, withAdditions } from "./additions";
import { judge } from "./judge";
import { matchAnswer, type Candidate } from "./match";
import { endlessPrompt, promptsForDay, seededRandom, shuffle } from "./schedule";
import { standingFor } from "./standing";
import { rarityPercent, readReply, recordAnswer, recordMiss, saveReply, spendOnce } from "./store";
import { seal, unseal, type Session } from "./token";

export class GameError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
  }
}

function publicState(session: Omit<Session, "nonce">): GameState {
  const { mode, day, played, score, lives, meter, over } = session;
  return { mode, day, played, score, lives, meter, over };
}

/** Any Descent up to today's. Tomorrow's stays shut. */
function descent(asked: unknown, now: number): number {
  const today = dayNumber(now);
  if (asked === undefined) return today;
  if (!Number.isInteger(asked) || (asked as number) < 1 || (asked as number) > today) {
    throw new GameError("That Descent isn’t open yet.", 400);
  }
  return asked as number;
}

export function startSession(mode: Mode, now = Date.now(), asked?: unknown): SessionResponse {
  const session: Omit<Session, "nonce"> = {
    mode,
    day: mode === "daily" ? descent(asked, now) : dayNumber(now),
    played: 0,
    score: 0,
    lives: mode === "endless" ? ENDLESS_LIVES : 0,
    meter: 0,
    over: false,
    seed: randomInt(2 ** 31),
    startedAt: null,
    bonusMs: 0,
    pending: null,
    marks: [],
  };
  return { token: seal(session), state: publicState(session) };
}

export function currentPrompt(session: Pick<Session, "mode" | "day" | "seed" | "played">): Prompt {
  return session.mode === "daily"
    ? promptsForDay(session.day)[session.played]
    : endlessPrompt(session.day, session.seed, session.played);
}

/** Every question this flight has already answered. */
export function playedPrompts(session: Session): Prompt[] {
  return Array.from({ length: session.played }, (_, played) => currentPrompt({ ...session, played }));
}

/** Notes an answer the bank doesn't know, unless it was already turned down in review. */
async function noteMiss(session: Session, prompt: Prompt, typed: string): Promise<void> {
  const key = answerKey(prompt.id, typed);
  if (key.endsWith(":") || (await rulebook()).dismissed.has(key)) return;
  await recordMiss(session.nonce, key);
}

function open(token: unknown): Session {
  const session = unseal(token);
  if (!session) throw new GameError("This flight has expired. Start a new one.", 400);
  if (session.over) throw new GameError("This flight has already landed.", 409);
  return session;
}

function remaining(session: Session, now: number): number {
  return ROUND_MS + session.bonusMs - (now - (session.startedAt ?? now));
}

/** Shows the next prompt and starts its clock, or picks up one already running. */
export async function nextRound(token: unknown, now = Date.now()): Promise<NextResponse> {
  let session = open(token);
  let current = token as string;
  if (session.startedAt === null) {
    if (await spendOnce(session.nonce)) {
      session.startedAt = now + READ_MS;
      current = seal(session);
      await saveReply(session.nonce, current);
    } else {
      // Asked twice: hand back the round already running, clock and all.
      const running = await readReply<string>(session.nonce);
      if (!running) throw new GameError("That round was already opened.", 409);
      current = running;
      session = open(running);
    }
  }
  const prompt = currentPrompt(session);
  return {
    token: current,
    state: publicState(session),
    round: {
      index: session.played,
      promptId: prompt.id,
      category: prompt.category,
      question: prompt.question,
      remainingMs: Math.max(0, remaining(session, now)),
      readMs: Math.max(0, (session.startedAt ?? now) - now),
    },
  };
}

function examplesFor(prompt: Prompt, seed: number): RoundResult["examples"] {
  const random = seededRandom(seed);
  return ([10, 30, 60, 85] as const).map((points) => ({
    points,
    names: shuffle(
      prompt.answers.filter((answer) => answer.points === points),
      random,
    )
      .slice(0, 4)
      .map((answer) => answer.name),
  }));
}

export interface GradeInput {
  token: unknown;
  /** What the player typed; null when the clock ran out on an empty box. */
  answer: string | null;
  /** Reply to "Did you mean?": true for yes, false for "keep mine". */
  confirm?: boolean;
  allowRetry?: boolean;
  /** False when this visitor has used up their AI look-ups for the minute. */
  mayJudge?: boolean;
}

export async function gradeRound(input: GradeInput, now = Date.now()): Promise<GradeResponse> {
  const session = open(input.token);
  if (session.startedAt === null) throw new GameError("Open the round first.", 409);

  const prompt = await withAdditions(currentPrompt(session));
  const typed = (input.answer ?? "").trim().slice(0, MAX_ANSWER_LENGTH);
  const timeLeft = remaining(session, now);
  const tooLate = timeLeft < -LATE_GRACE_MS;

  let found: Candidate | null = null;
  let countedAs: string | null = null;

  if (typed && !tooLate) {
    if (session.pending && input.confirm === true) {
      const confirmed = matchAnswer(prompt, session.pending);
      if (confirmed.type === "exact") {
        found = confirmed.candidate;
        countedAs = session.pending;
      }
    } else {
      const match = matchAnswer(prompt, typed);
      if (match.type === "exact") {
        found = match.candidate;
        if (match.reworded) countedAs = match.candidate.name;
      } else if (match.type === "suggest" && input.confirm !== false) {
        const bonusMs = SUGGEST_BONUS_MS;
        const updated = { ...session, pending: match.label, bonusMs };
        return {
          status: "suggest",
          token: seal(updated),
          suggestion: match.label,
          remainingMs: Math.max(0, remaining(updated, now)),
        };
      } else {
        found = input.mayJudge === false ? null : await judge(prompt, typed);
        // At the buzzer the box often holds half a word, so only answers sent in time are noted.
        if (!found && timeLeft > 0) await noteMiss(session, prompt, typed);
        if (!found && input.allowRetry && timeLeft > 1_000) {
          return { status: "retry", message: "Not on our list. Try another!" };
        }
      }
    }
  }

  if (!(await spendOnce(session.nonce))) {
    const earlier = await readReply<GradeResponse & { status: "done" }>(session.nonce);
    if (earlier && earlier.result.typed === (typed || null)) return earlier;
    throw new GameError("That round was already answered.", 409);
  }

  const points = found?.points ?? 0;
  const updated: Session = {
    ...session,
    played: session.played + 1,
    score: session.score + points,
    marks: session.mode === "daily" ? [...session.marks, points] : [],
    startedAt: null,
    bonusMs: 0,
    pending: null,
  };
  let lifeRestored = false;
  if (session.mode === "endless") {
    updated.meter = session.meter + points;
    if (points === 0) updated.lives -= 1;
    if (updated.lives > 0 && updated.meter >= ENDLESS_METER) {
      if (updated.lives < ENDLESS_LIVES) {
        updated.lives += 1;
        updated.meter -= ENDLESS_METER;
        lifeRestored = true;
      } else {
        updated.meter = ENDLESS_METER;
      }
    }
    updated.over = updated.lives <= 0;
  } else {
    updated.over = updated.played >= ROUNDS_PER_DAY;
  }

  const [crowd, standing] = await Promise.all([
    recordAnswer(prompt.id, session.mode === "daily" ? session.day : null, found?.name ?? null),
    session.mode === "daily" && updated.over ? standingFor(updated.day, updated.score) : null,
  ]);
  const missedGem = prompt.gems.find((gem) => gem.name !== found?.name) ?? prompt.gems[0];

  const reply: GradeResponse = {
    status: "done",
    token: seal(updated),
    state: publicState(updated),
    lifeRestored,
    standing,
    result: {
      index: session.played,
      promptId: prompt.id,
      question: prompt.question,
      typed: typed || null,
      countedAs,
      points,
      quip: found?.quip ?? null,
      fact: found?.fact ?? null,
      revealedGem: { name: missedGem.name, fact: missedGem.fact },
      examples: examplesFor(prompt, session.day * 97 + session.played),
      crowd,
      rarityPercent: rarityPercent(crowd),
    },
  };
  await saveReply(session.nonce, reply);
  return reply;
}
