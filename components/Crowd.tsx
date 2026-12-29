import type { QuestionStats, RoundResult } from "@/lib/types";

/** What other players said: your answer, then the crowd's favourites once the day's stats load. */
export function Crowd({ result, stats }: { result: RoundResult; stats?: QuestionStats }) {
  const lines: string[] = [];
  // Saved flights from before this existed have no crowd.
  if (result.crowd) lines.push(yours(result.crowd.same, result.crowd.players, result.rarityPercent));
  if (stats && stats.players > 1) {
    if (stats.top.length > 0) {
      lines.push(`Most said: ${stats.top.map((item) => `${item.name} ${item.percent}%`).join(", ")}.`);
    }
    if (stats.rarest) lines.push(`Rarest find: ${stats.rarest.name}.`);
    if (stats.missPercent > 0) lines.push(`${stats.missPercent}% missed.`);
  }
  return lines.length > 0 ? <p className="crowd">{lines.join(" ")}</p> : null;
}

function yours(same: number, players: number, percent: number | null): string {
  if (percent !== null) return `${percent}% of players said this.`;
  if (same === 1) return players === 1 ? "You’re the first to answer this one." : `None of the ${players - 1} before you said this.`;
  return `${same} of ${players} players said this.`;
}
