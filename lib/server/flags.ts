import "server-only";
import { getPrompt } from "@/data/prompts";
import { MAX_ANSWER_LENGTH, MAX_NOTE_LENGTH } from "@/lib/config";
import type { Answer, Prompt, ReviewItem, ReviewQueue } from "@/lib/types";
import { answerKey, refreshRulebook, rulebook, withAdditions, type Addition } from "./additions";
import { GameError, playedPrompts } from "./game";
import { candidates, matchAnswer, normalize } from "./match";
import { redis } from "./store";
import { unseal } from "./token";

const MAX_FLAGS_PER_FLIGHT = 20;
const FLIGHT_LIFE_S = 7 * 86_400;
const QUEUE_LENGTH = 200;
/** One stray typo isn't worth reviewing; the same rejected answer twice may be. */
const MIN_MISSES = 2;

function clean(value: unknown, limit: number): string {
  return typeof value === "string" ? value.trim().replace(/\s+/g, " ").slice(0, limit) : "";
}

/** The answer already accepted for this text, if any. */
function acceptedAs(prompt: Prompt, text: string): string | null {
  const match = matchAnswer(prompt, text);
  return match.type === "exact" ? match.candidate.name : null;
}

/**
 * "That should count", or a suggested answer. The flight's token proves the
 * player has already played the question, and limits one flight to one vote
 * per answer without keeping anything about the player.
 */
export async function flagAnswer(body: Record<string, unknown>): Promise<{ accepted: string | null }> {
  const session = unseal(body.token);
  if (!session) throw new GameError("This flight has expired, so it can't send answers.", 400);
  const text = clean(body.answer, MAX_ANSWER_LENGTH);
  const bankPrompt = playedPrompts(session).find((item) => item.id === body.promptId);
  if (!bankPrompt || !normalize(text)) throw new GameError("Nothing to send.", 400);

  const accepted = acceptedAs(await withAdditions(bankPrompt), text);
  if (accepted) return { accepted };

  const key = answerKey(bankPrompt.id, text);
  if ((await rulebook()).dismissed.has(key)) return { accepted: null };

  const flight = `flagged:${session.day}:${session.seed}`;
  const rows = await redis([
    ["SADD", flight, key],
    ["SCARD", flight],
    ["EXPIRE", flight, FLIGHT_LIFE_S],
  ]);
  if (!rows) throw new GameError("We can't save suggestions right now.", 503);
  if (Number(rows[0]) !== 1) return { accepted: null };
  if (Number(rows[1]) > MAX_FLAGS_PER_FLIGHT) throw new GameError("That's plenty from one flight. Thank you!", 429);

  const note = clean(body.note, MAX_NOTE_LENGTH);
  const saved = await redis([
    ["ZINCRBY", "flags", 1, key],
    // The first spelling is kept, but a later explanation still gets through.
    ["HSETNX", "flag-text", key, text],
    ...(note ? [["HSET", "flag-notes", key, note]] : []),
  ]);
  if (!saved) throw new GameError("We can't save suggestions right now.", 503);
  return { accepted: null };
}

function pairs(row: unknown): [string, number][] {
  if (!Array.isArray(row)) return [];
  return Array.from({ length: row.length / 2 }, (_, i) => [String(row[i * 2]), Number(row[i * 2 + 1])]);
}

/** Everything waiting for a decision, and everything already added. */
export async function reviewQueue(): Promise<ReviewQueue> {
  refreshRulebook();
  const { additions, dismissed } = await rulebook();
  const rows = await redis([
    ["ZREVRANGE", "flags", 0, QUEUE_LENGTH - 1, "WITHSCORES"],
    ["ZREVRANGE", "misses", 0, QUEUE_LENGTH - 1, "WITHSCORES"],
  ]);
  if (!rows) throw new GameError("The database isn't connected, so there is nothing to review yet.", 503);

  const flags = new Map(pairs(rows[0]));
  const misses = new Map(pairs(rows[1]).filter(([, count]) => count >= MIN_MISSES));
  const keys = [...new Set([...flags.keys(), ...misses.keys()])].filter(
    (key) => !dismissed.has(key) && !additions.has(key),
  );
  const details = keys.length
    ? await redis([
        ["HMGET", "flag-text", ...keys],
        ["HMGET", "flag-notes", ...keys],
        // A flagged answer can sit below the top misses, so ask for each count.
        ["ZMSCORE", "misses", ...keys],
      ])
    : [];
  const column = (index: number) => (details?.[index] ?? []) as (string | null)[];

  const items: ReviewItem[] = [];
  const questions: ReviewQueue["questions"] = {};
  for (const [index, key] of keys.entries()) {
    const split = key.indexOf(":");
    const bankPrompt = getPrompt(key.slice(0, split));
    if (!bankPrompt) continue;
    const prompt = await withAdditions(bankPrompt);
    const text = column(0)[index] ?? key.slice(split + 1);
    const match = matchAnswer(prompt, text);
    if (match.type === "exact") continue;
    questions[prompt.id] ??= {
      question: prompt.question,
      answers: candidates(prompt).map(({ candidate }) => ({ name: candidate.name, points: candidate.points })),
    };
    items.push({
      promptId: prompt.id,
      text,
      note: column(1)[index] ?? null,
      flags: flags.get(key) ?? 0,
      misses: Number(column(2)[index] ?? 0),
      closeTo: match.type === "suggest" ? match.candidate.name : null,
    });
  }
  items.sort((a, b) => b.flags - a.flags || b.misses - a.misses);
  return {
    items,
    questions,
    added: [...additions.values()].reverse().map((item) => ({
      ...item,
      question: getPrompt(item.promptId)?.question ?? item.promptId,
    })),
  };
}

const POINTS: readonly unknown[] = [10, 30, 60, 85] satisfies Answer["points"][];

/** Adds, dismisses or takes back one answer. */
export async function decide(body: Record<string, unknown>): Promise<{ ok: true }> {
  const bankPrompt = typeof body.promptId === "string" ? getPrompt(body.promptId) : undefined;
  const spelling = clean(body.text, MAX_ANSWER_LENGTH);
  if (!bankPrompt || !normalize(spelling)) throw new GameError("That answer has no question to go with.", 400);
  const key = answerKey(bankPrompt.id, spelling);
  const settled = [
    ["ZREM", "flags", key],
    ["ZREM", "misses", key],
    ["HDEL", "flag-text", key],
    ["HDEL", "flag-notes", key],
  ];

  let commands: (string | number)[][];
  if (body.action === "dismiss") {
    commands = [["SADD", "dismissed", key], ...settled];
  } else if (body.action === "remove") {
    refreshRulebook();
    const { additions } = await rulebook();
    const gone = additions.get(key);
    // Other spellings of a removed answer have nothing left to point at.
    const orphans = [...additions].filter(
      ([, item]) => gone?.points && item.points === null && item.promptId === gone.promptId && item.name === gone.name,
    );
    commands = [["HDEL", "additions", key, ...orphans.map(([orphan]) => orphan)]];
  } else if (body.action === "add") {
    refreshRulebook();
    const prompt = await withAdditions(bankPrompt);
    const name = clean(body.name, MAX_ANSWER_LENGTH);
    const points = body.points === null ? null : (body.points as Answer["points"]);
    if (points === null) {
      if (!candidates(prompt).some(({ candidate }) => candidate.name === name)) {
        throw new GameError("Pick the answer it means.", 400);
      }
    } else if (!POINTS.includes(points) || !normalize(name)) {
      throw new GameError("Give it a name and a tier.", 400);
    }
    const already = acceptedAs(prompt, spelling);
    if (already) throw new GameError(`That already counts as ${already}.`, 409);
    const listed = points === null ? null : acceptedAs(prompt, name);
    if (listed) throw new GameError(`${listed} is already an answer. Add this as another spelling of it.`, 409);
    const addition: Addition = { promptId: prompt.id, spelling, name, points };
    commands = [["HSET", "additions", key, JSON.stringify(addition)], ["SREM", "dismissed", key], ...settled];
  } else {
    throw new GameError("Unknown action.", 400);
  }
  if (!(await redis(commands))) throw new GameError("That didn't save. Try again.", 503);
  refreshRulebook();
  return { ok: true };
}
