import "server-only";
import type { Answer, Prompt } from "@/lib/types";
import { normalize } from "./match";
import { redis } from "./store";

/**
 * Answers approved on the review page. They live in the store and are laid over
 * the question bank, so an approval counts within a minute, without a deploy.
 */
export interface Addition {
  promptId: string;
  /** What the player typed. */
  spelling: string;
  /** The answer as shown to players. */
  name: string;
  /** Points for a new answer; null when it is another spelling of `name`. */
  points: Answer["points"] | null;
}

interface Rulebook {
  additions: Map<string, Addition>;
  /** Keys turned down on the review page. */
  dismissed: Set<string>;
  /** Prompts with their additions merged in, built when first needed. */
  merged: Map<string, Prompt>;
}

const FRESH_MS = 60_000;
const RETRY_MS = 10_000;
let book: Rulebook = { additions: new Map(), dismissed: new Set(), merged: new Map() };
let staleAt = 0;

/** One answer to one question, however it was capitalised or punctuated. */
export function answerKey(promptId: string, text: string): string {
  return `${promptId}:${normalize(text)}`;
}

export async function rulebook(now = Date.now()): Promise<Rulebook> {
  if (now < staleAt) return book;
  // Set first, so requests arriving meanwhile use the old book instead of queueing.
  staleAt = now + RETRY_MS;
  const rows = await redis([
    ["HGETALL", "additions"],
    ["SMEMBERS", "dismissed"],
  ]);
  if (rows && Array.isArray(rows[0]) && Array.isArray(rows[1])) {
    const flat = rows[0] as string[];
    const additions = new Map<string, Addition>();
    for (let i = 0; i < flat.length; i += 2) additions.set(flat[i], JSON.parse(flat[i + 1]) as Addition);
    book = { additions, dismissed: new Set(rows[1] as string[]), merged: new Map() };
    staleAt = now + FRESH_MS;
  }
  return book;
}

/** Makes the next look-up read the store again. */
export function refreshRulebook(): void {
  staleAt = 0;
}

export function merge(prompt: Prompt, additions: Addition[]): Prompt {
  const spellings = (name: string) =>
    additions.filter((item) => item.points === null && item.name === name).map((item) => item.spelling);
  const extended = <T extends { name: string; aliases: string[] }>(items: T[]): T[] =>
    items.map((item) => ({ ...item, aliases: [...item.aliases, ...spellings(item.name)] }));
  const fresh = additions.flatMap(({ name, spelling, points }): Answer[] =>
    points === null ? [] : [{ name, aliases: [spelling], points }],
  );
  return {
    ...prompt,
    gems: extended(prompt.gems),
    traps: extended(prompt.traps),
    answers: extended([...prompt.answers, ...fresh]),
  };
}

export async function withAdditions(prompt: Prompt): Promise<Prompt> {
  const { additions, merged } = await rulebook();
  let result = merged.get(prompt.id);
  if (!result) {
    const own = [...additions.values()].filter((item) => item.promptId === prompt.id);
    result = own.length > 0 ? merge(prompt, own) : prompt;
    merged.set(prompt.id, result);
  }
  return result;
}
