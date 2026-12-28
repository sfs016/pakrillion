import { ROUNDS_PER_DAY } from "./config";
import type { Points } from "./types";

export interface Tier {
  points: Points;
  name: string;
  /** The name in English. */
  meaning: string;
  blurb: string;
  emoji: string;
  /** Text and accent colour on dark green. */
  color: string;
}

/**
 * One question orders the whole ladder: who else would know this answer? It
 * runs from a guest, who says the first thing in their head, up to a king.
 */
export const TIERS: Tier[] = [
  { points: 10, name: "Mehmaan", meaning: "Guest", blurb: "The first thing anyone would say", emoji: "☕", color: "#e0a875" },
  { points: 15, name: "Jugaadu", meaning: "Hustler", blurb: "Wrong, but too witty to ignore", emoji: "🔧", color: "#ff9fc0" },
  { points: 30, name: "Padosi", meaning: "Neighbour", blurb: "Good, but plenty of people know it", emoji: "🏠", color: "#7cc8ff" },
  { points: 60, name: "Ustad", meaning: "Master", blurb: "You really have to know your stuff", emoji: "🎓", color: "#c3a6ff" },
  { points: 85, name: "Badshah", meaning: "King", blurb: "Almost nobody gets here", emoji: "👑", color: "#ffd257" },
  { points: 100, name: "One in a Pakrillion", meaning: "Legend", blurb: "The rarest answer there is", emoji: "💎", color: "#4dffb0" },
];

export const MISS: Tier = {
  points: 0,
  name: "Miss",
  meaning: "Miss",
  blurb: "The wind had other plans",
  emoji: "❌",
  color: "#ff8d7a",
};

export function tierFor(points: number): Tier {
  return TIERS.find((tier) => tier.points === points) ?? MISS;
}

export interface Rank {
  tier: Tier;
  /** The lowest score out of 700 that earns it. */
  from: number;
  line: string;
}

/** What a whole game earns. Jugaadu is a joke answer, so it isn't a rank. */
export const RANKS: Rank[] = [
  { tier: tierFor(10), from: 0, line: "Sit, have some chai. Tomorrow you go deeper." },
  { tier: tierFor(30), from: 150, line: "You know the mohalla, and the mohalla knows you." },
  { tier: tierFor(60), from: 250, line: "People call you to settle arguments." },
  { tier: tierFor(85), from: 400, line: "The whole room stands up when you walk in." },
  { tier: tierFor(100), from: 550, line: "Nobody flies like this. Screenshot it." },
];

/** Endless flights vary in length, so they are ranked on the same score per round. */
export function rankIndex(score: number, rounds: number): number {
  const scaled = rounds > 0 ? (score / rounds) * ROUNDS_PER_DAY : 0;
  return RANKS.reduce((best, rank, index) => (scaled >= rank.from ? index : best), 0);
}

export function rankFor(score: number, rounds: number): Tier {
  return RANKS[rankIndex(score, rounds)].tier;
}
