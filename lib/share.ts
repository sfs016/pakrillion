import { ROUNDS_PER_DAY, SITE_URL } from "./config";
import { rankFor, tierFor } from "./tiers";
import type { Points } from "./types";
import { ZONES, type ZoneId } from "./zones";

/** Shares lead back to the address the player is on. */
const home = () => (typeof window === "undefined" ? SITE_URL : window.location.origin);

export const MAX_SCORE = ROUNDS_PER_DAY * 100;

export function shareDaily(day: number, zone: ZoneId, score: number, marks: Points[], link = true): string {
  const rank = rankFor(score, ROUNDS_PER_DAY);
  return [
    `Pakrillion #${day} 🇵🇰🪂 ${ZONES[zone].name}`,
    `${score}/${MAX_SCORE} ${rank.emoji} ${rank.name}`,
    marks.map((points) => tierFor(points).emoji).join(""),
    ...(link ? [home()] : []),
  ].join("\n");
}

export function shareEndless(score: number, rounds: number, link = true): string {
  const rank = rankFor(score, rounds);
  return ["Pakrillion Endless Flight 🇵🇰🪂", `${score} points over ${rounds} rounds ${rank.emoji} ${rank.name}`, ...(link ? [home()] : [])].join("\n");
}
