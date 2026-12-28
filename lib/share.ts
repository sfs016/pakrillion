import { ROUNDS_PER_DAY, SITE_URL } from "./config";
import { rankFor, type Tier } from "./tiers";

/** Shares lead back to the address the player is on. */
const home = () => (typeof window === "undefined" ? SITE_URL : window.location.origin);

export const MAX_SCORE = ROUNDS_PER_DAY * 100;

/** Friends who have never played read this, so it says what the game is. */
const DARE = "The rarer your answer, the more you score. Can you beat me?";

const rankLine = (rank: Tier) => `Rank: ${rank.name} (${rank.meaning})`;

/** The score as a bar. Only a perfect game fills it, and any points at all show. */
function bar(score: number): string {
  const full = score >= MAX_SCORE ? ROUNDS_PER_DAY : Math.min(ROUNDS_PER_DAY - 1, Math.max(score > 0 ? 1 : 0, Math.round(score / 100)));
  return "🟩".repeat(full) + "⬜".repeat(ROUNDS_PER_DAY - full);
}

/** The words carry the whole result, so it still reads if an app drops the emoji. */
export function shareDaily(day: number, score: number, link = true): string {
  return [
    `I scored ${score} out of ${MAX_SCORE} on Pakrillion #${day} 🪂`,
    bar(score),
    rankLine(rankFor(score, ROUNDS_PER_DAY)),
    "",
    DARE,
    ...(link ? [home()] : []),
  ].join("\n");
}

export function shareEndless(score: number, rounds: number, link = true): string {
  return [
    `I scored ${score} points in ${rounds} ${rounds === 1 ? "round" : "rounds"} of Pakrillion Endless Flight 🪂`,
    rankLine(rankFor(score, rounds)),
    "",
    DARE,
    ...(link ? [home()] : []),
  ].join("\n");
}

/** Not wa.me: its redirect replaces every emoji with a broken character. */
export function whatsAppLink(text: string): string {
  return `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
}
