import "server-only";
import type { Crowd } from "@/lib/types";

/**
 * Optional Redis over REST (Upstash, or Vercel's Redis integration). Without
 * it the game is fully playable: used tokens are then remembered per server
 * instance, and player statistics are labelled as estimates.
 */
const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;

export const hasStore = Boolean(url && token);

/** Previews can share the live database, so their test plays go under names of their own. */
const prefix = process.env.VERCEL_ENV === "preview" ? "preview:" : "";

type Command = (string | number)[];

/** Runs commands in one trip. Null means there is no store or it didn't answer. */
export async function redis(commands: Command[]): Promise<unknown[] | null> {
  if (!url || !token) return null;
  try {
    const response = await fetch(`${url}/pipeline`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify(commands.map(([name, key, ...rest]) => [name, `${prefix}${key}`, ...rest])),
      signal: AbortSignal.timeout(1_500),
      cache: "no-store",
    });
    if (!response.ok) return null;
    const rows = (await response.json()) as { result?: unknown }[];
    return rows.map((row) => row.result);
  } catch {
    return null;
  }
}

const spent = new Map<string, number>();
const TOKEN_LIFE_S = 2 * 86_400;

/** Marks a token as used. False means it was used before. */
export async function spendOnce(nonce: string): Promise<boolean> {
  if (spent.has(nonce)) return false;
  spent.set(nonce, Date.now());
  if (spent.size > 20_000) {
    for (const old of spent.keys()) {
      spent.delete(old);
      if (spent.size <= 15_000) break;
    }
  }
  const rows = await redis([["SET", `spent:${nonce}`, 1, "NX", "EX", TOKEN_LIFE_S]]);
  return rows === null || rows[0] === "OK";
}

const replies = new Map<string, string>();

/**
 * Remembers the reply to a spent token, so a phone that lost signal can ask
 * again and get the same reply instead of losing its round.
 */
export async function saveReply(nonce: string, reply: unknown): Promise<void> {
  const text = JSON.stringify(reply);
  if (replies.size > 5_000) replies.clear();
  replies.set(nonce, text);
  await redis([["SET", `reply:${nonce}`, text, "EX", 600]]);
}

export async function readReply<T>(nonce: string): Promise<T | null> {
  let text = replies.get(nonce) ?? null;
  if (!text) {
    const rows = await redis([["GET", `reply:${nonce}`]]);
    if (rows && typeof rows[0] === "string") text = rows[0];
  }
  return text ? (JSON.parse(text) as T) : null;
}

const hits = new Map<string, { count: number; until: number; limit: number }>();

/** A simple per-instance brake on scripts; a person never gets near it. */
export function allowRequest(who: string, limit = 90, windowMs = 60_000): boolean {
  const now = Date.now();
  const entry = hits.get(who);
  if (!entry || entry.until < now) {
    if (hits.size > 10_000) hits.clear();
    hits.set(who, { count: 1, until: now + windowMs, limit });
    return true;
  }
  entry.count += 1;
  return entry.count <= limit;
}

/** Whether a visitor has used up a brake, without counting this request. */
export function isBlocked(who: string): boolean {
  const entry = hits.get(who);
  return Boolean(entry && entry.until >= Date.now() && entry.count >= entry.limit);
}

const MIN_ANSWERS = 50;
/** Fields beside the answer names in each question's tally. */
export const MISS_FIELD = "(miss)";
export const PLAYS_FIELD = "(plays)";

/** Daily answers are tallied per Descent; Endless keeps one tally per question. */
export function answersKey(promptId: string, day: number | null): string {
  return `answers:${day ?? "endless"}:${promptId}`;
}

/** Counts an answer and returns how many players have given it so far. */
export async function recordAnswer(promptId: string, day: number | null, name: string | null): Promise<Crowd | null> {
  const key = answersKey(promptId, day);
  const rows = await redis([
    ["HINCRBY", key, name ?? MISS_FIELD, 1],
    ["HINCRBY", key, PLAYS_FIELD, 1],
  ]);
  if (!rows || name === null) return null;
  const [same, players] = rows.map(Number);
  return same > 0 && players > 0 ? { same, players } : null;
}

/** A percentage, once there are enough players for one to mean something. */
export function rarityPercent(crowd: Crowd | null): number | null {
  if (!crowd || crowd.players < MIN_ANSWERS) return null;
  return Math.max(1, Math.round((crowd.same / crowd.players) * 100));
}

/** Reads a hash of counters. */
export function toCounts(row: unknown): Map<string, number> {
  const flat = Array.isArray(row) ? row : [];
  return new Map(Array.from({ length: flat.length / 2 }, (_, i) => [String(flat[i * 2]), Number(flat[i * 2 + 1])]));
}

/** Players in each 50-point band. */
export function parseCurve(scores: Map<string, number>): number[] {
  return Array.from({ length: 14 }, (_, band) => scores.get(String(band)) ?? 0);
}

/** Counts a finished Daily and returns players per 50-point band so far. */
export async function recordScore(day: number, score: number): Promise<number[] | null> {
  const band = Math.min(13, Math.floor(score / 50));
  const rows = await redis([
    ["HINCRBY", `scores:${day}`, String(band), 1],
    ["HINCRBY", `scores:${day}`, "sum", score],
    ["HGETALL", `scores:${day}`],
  ]);
  return rows && Array.isArray(rows[2]) ? parseCurve(toCounts(rows[2])) : null;
}

const MAX_MISSES = 20_000;
const counted = new Set<string>();

/** Tallies a rejected answer once per round, so gaps in the bank show up even when nobody flags them. */
export async function recordMiss(nonce: string, key: string): Promise<void> {
  const once = `${nonce}:${key}`;
  if (counted.has(once)) return;
  if (counted.size > 10_000) counted.clear();
  counted.add(once);
  await redis([
    ["ZINCRBY", "misses", 1, key],
    ["ZREMRANGEBYRANK", "misses", 0, -MAX_MISSES - 1],
  ]);
}

const rulings = new Map<string, string>();

export async function readRuling(cacheKey: string): Promise<string | null> {
  const local = rulings.get(cacheKey);
  if (local) return local;
  const rows = await redis([["GET", `ruling:${cacheKey}`]]);
  return rows && typeof rows[0] === "string" ? rows[0] : null;
}

export async function saveRuling(cacheKey: string, ruling: string): Promise<void> {
  if (rulings.size > 5_000) rulings.clear();
  rulings.set(cacheKey, ruling);
  await redis([["SET", `ruling:${cacheKey}`, ruling]]);
}
