import { MAX_DEPTH, METRES_PER_POINT, ROUNDS_PER_DAY, SITE_URL } from "./config";
import { rankFor, tierFor } from "./tiers";
import type { Points } from "./types";
import { ZONES, type ZoneId } from "./zones";

export function metres(points: number): string {
  return (points * METRES_PER_POINT).toLocaleString("en-GB");
}

export function shareDaily(day: number, zone: ZoneId, score: number, marks: Points[]): string {
  return [
    `Pakrillion #${day} 🇵🇰🪂 ${ZONES[zone].name}`,
    `${metres(score)} m of ${MAX_DEPTH.toLocaleString("en-GB")} m`,
    marks.map((points) => tierFor(points).emoji).join(""),
    `Rank: ${rankFor(score, ROUNDS_PER_DAY).name}`,
    SITE_URL,
  ].join("\n");
}

export function shareEndless(score: number, rounds: number): string {
  return [
    "Pakrillion Endless Flight 🇵🇰🪂",
    `${metres(score)} m over ${rounds} rounds`,
    `Rank: ${rankFor(score, rounds).name}`,
    SITE_URL,
  ].join("\n");
}
