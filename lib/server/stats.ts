import "server-only";
import type { AnswerStat, DayStats, Prompt, QuestionStats } from "@/lib/types";
import { withAdditions } from "./additions";
import { GameError } from "./game";
import { candidates } from "./match";
import { promptsForDay } from "./schedule";
import { answersKey, MISS_FIELD, parseCurve, PLAYS_FIELD, redis, toCounts } from "./store";
import { unseal } from "./token";

const FRESH_MS = 20_000;
const TOP = 3;
let cached: { day: number; until: number; stats: DayStats } | null = null;

export function summarise(prompt: Prompt, counts: Map<string, number>): QuestionStats {
  const players = counts.get(PLAYS_FIELD) ?? 0;
  // Only names from the bank or the review page: text a player typed never reaches another player.
  const said = candidates(prompt)
    .map(({ candidate }) => ({ name: candidate.name, points: candidate.points, count: counts.get(candidate.name) ?? 0 }))
    .filter((item) => item.count > 0)
    .sort((a, b) => b.count - a.count || a.points - b.points);
  const share = (count: number) => (players > 0 ? Math.round((count / players) * 100) : 0);
  const top: AnswerStat[] = said.slice(0, TOP).map(({ name, points, count }) => ({ name, points, percent: share(count) }));
  const rarest = said.slice(TOP).at(-1) ?? null;
  return { promptId: prompt.id, players, missPercent: share(counts.get(MISS_FIELD) ?? 0), top, rarest };
}

/** How everyone did on a Descent. Only for players who have finished it, because it names answers. */
export async function dayStats(token: unknown, now = Date.now()): Promise<DayStats | null> {
  const session = unseal(token);
  if (!session || session.mode !== "daily" || !session.over) {
    throw new GameError("Finish the Descent to see how everyone did.", 403);
  }
  const { day } = session;
  if (cached?.day === day && now < cached.until) return cached.stats;

  const prompts = await Promise.all(promptsForDay(day).map(withAdditions));
  const rows = await redis([
    ["HGETALL", `scores:${day}`],
    ...prompts.map((prompt) => ["HGETALL", answersKey(prompt.id, day)]),
  ]);
  if (!rows) return null;
  const scores = toCounts(rows[0]);
  const curve = parseCurve(scores);
  const players = curve.reduce((sum, count) => sum + count, 0);
  const stats: DayStats = {
    day,
    players,
    average: players > 0 ? Math.round((scores.get("sum") ?? 0) / players) : 0,
    curve,
    questions: prompts.map((prompt, index) => summarise(prompt, toCounts(rows[index + 1]))),
  };
  cached = { day, until: now + FRESH_MS, stats };
  return stats;
}
