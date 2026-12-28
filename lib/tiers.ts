import type { Points } from "./types";

export interface Tier {
  points: Points;
  name: string;
  blurb: string;
  emoji: string;
  /** Text and accent colour on dark green. */
  color: string;
}

export const TIERS: Tier[] = [
  { points: 10, name: "Chai Tapri", blurb: "Everyone at the tapri said it too", emoji: "☕", color: "#e0a875" },
  { points: 15, name: "Jugaad", blurb: "Wrong, but too witty to ignore", emoji: "🔧", color: "#ff9fc0" },
  { points: 30, name: "Galli Cricket", blurb: "Solid shot, familiar street", emoji: "🏏", color: "#9ddc6a" },
  { points: 60, name: "Hidden Gem", blurb: "Not many people get here", emoji: "💎", color: "#6fe0e6" },
  { points: 85, name: "K2 Summit", blurb: "The air is thin up here", emoji: "🏔️", color: "#c9d8ff" },
  { points: 100, name: "One in a Pakrillion", blurb: "The rarest answer on the board", emoji: "👑", color: "#ffd257" },
];

export const MISS: Tier = {
  points: 0,
  name: "Miss",
  blurb: "The wind had other plans",
  emoji: "❌",
  color: "#ff8d7a",
};

export function tierFor(points: number): Tier {
  return TIERS.find((tier) => tier.points === points) ?? MISS;
}

/** The badge for a whole game, from the average points per round. */
export function rankFor(score: number, rounds: number): Tier {
  const average = rounds > 0 ? score / rounds : 0;
  if (average >= 90) return tierFor(100);
  if (average >= 70) return tierFor(85);
  if (average >= 48) return tierFor(60);
  if (average >= 26) return tierFor(30);
  if (average >= 14) return tierFor(15);
  return tierFor(10);
}
