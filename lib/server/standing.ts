import "server-only";
import type { Standing } from "@/lib/types";
import { recordScore } from "./store";

const MIN_PLAYERS = 100;
/** A hand-set bell around 230 points, used until enough people have played. */
const ESTIMATE = Array.from({ length: 14 }, (_, band) =>
  Math.round(1_000 * Math.exp(-(((band * 50 + 25 - 230) / 105) ** 2) / 2)),
);

/** Share of the curve below a score, counting half of the score's own band. */
export function percentileOf(curve: number[], score: number): number {
  const total = curve.reduce((sum, count) => sum + count, 0);
  if (total === 0) return 50;
  const band = Math.min(13, Math.floor(score / 50));
  const into = Math.min(1, (score - band * 50) / 50);
  const below = curve.slice(0, band).reduce((sum, count) => sum + count, 0) + curve[band] * into;
  return Math.min(99, Math.max(1, Math.round((below / total) * 100)));
}

export async function standingFor(day: number, score: number): Promise<Standing> {
  const real = await recordScore(day, score);
  const players = real?.reduce((sum, count) => sum + count, 0) ?? 0;
  if (real && players >= MIN_PLAYERS) {
    return { percentile: percentileOf(real, score), curve: real, source: "players", players };
  }
  return { percentile: percentileOf(ESTIMATE, score), curve: ESTIMATE, source: "estimate", players };
}
