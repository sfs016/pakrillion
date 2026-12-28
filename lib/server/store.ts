import "server-only";

/**
 * Optional Redis over REST (Upstash, or Vercel's Redis integration). Without
 * it the game is fully playable: used tokens are then remembered per server
 * instance, and player statistics are labelled as estimates.
 */
const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const key = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;

export const hasStore = Boolean(url && key);

type Command = (string | number)[];

async function pipeline(commands: Command[]): Promise<unknown[] | null> {
  if (!url || !key) return null;
  try {
    const response = await fetch(`${url}/pipeline`, {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify(commands),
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
  const rows = await pipeline([["SET", `spent:${nonce}`, 1, "NX", "EX", TOKEN_LIFE_S]]);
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
  await pipeline([["SET", `reply:${nonce}`, text, "EX", 600]]);
}

export async function readReply<T>(nonce: string): Promise<T | null> {
  let text = replies.get(nonce) ?? null;
  if (!text) {
    const rows = await pipeline([["GET", `reply:${nonce}`]]);
    if (rows && typeof rows[0] === "string") text = rows[0];
  }
  return text ? (JSON.parse(text) as T) : null;
}

const hits = new Map<string, { count: number; until: number }>();

/** A simple per-instance brake on scripts; a person never gets near it. */
export function allowRequest(who: string, limit = 90, windowMs = 60_000): boolean {
  const now = Date.now();
  const entry = hits.get(who);
  if (!entry || entry.until < now) {
    if (hits.size > 10_000) hits.clear();
    hits.set(who, { count: 1, until: now + windowMs });
    return true;
  }
  entry.count += 1;
  return entry.count <= limit;
}

const MIN_ANSWERS = 50;

/** Counts an answer and returns the share of players who gave it. */
export async function recordAnswer(promptId: string, name: string | null): Promise<number | null> {
  const field = name ?? "(miss)";
  const rows = await pipeline([
    ["HINCRBY", `answers:${promptId}`, field, 1],
    ["INCR", `plays:${promptId}`],
  ]);
  if (!rows || name === null) return null;
  const [same, total] = rows.map(Number);
  return total >= MIN_ANSWERS ? Math.max(1, Math.round((same / total) * 100)) : null;
}

/** Counts a finished Daily and returns players per 50-point band so far. */
export async function recordScore(day: number, score: number): Promise<number[] | null> {
  const band = Math.min(13, Math.floor(score / 50));
  const rows = await pipeline([
    ["HINCRBY", `scores:${day}`, String(band), 1],
    ["HGETALL", `scores:${day}`],
  ]);
  if (!rows || !Array.isArray(rows[1])) return null;
  const curve = Array.from({ length: 14 }, () => 0);
  const flat = rows[1] as string[];
  for (let i = 0; i < flat.length; i += 2) curve[Number(flat[i])] = Number(flat[i + 1]);
  return curve;
}

/** Keeps "that should count" reports: in Redis if present, always in the logs. */
export async function recordReport(promptId: string, answer: string): Promise<void> {
  console.info(JSON.stringify({ event: "answer_report", promptId, answer }));
  await pipeline([["HINCRBY", `reports:${promptId}`, answer.toLowerCase(), 1]]);
}

const rulings = new Map<string, string>();

export async function readRuling(cacheKey: string): Promise<string | null> {
  const local = rulings.get(cacheKey);
  if (local) return local;
  const rows = await pipeline([["GET", `ruling:${cacheKey}`]]);
  return rows && typeof rows[0] === "string" ? rows[0] : null;
}

export async function saveRuling(cacheKey: string, ruling: string): Promise<void> {
  if (rulings.size > 5_000) rulings.clear();
  rulings.set(cacheKey, ruling);
  await pipeline([["SET", `ruling:${cacheKey}`, ruling]]);
}
