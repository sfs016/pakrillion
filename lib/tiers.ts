import { ROUNDS_PER_DAY } from "./config";
import type { Points } from "./types";

export interface Tier {
  points: Points;
  name: string;
  /** The name in English. */
  meaning: string;
  blurb: string;
  /** Text and accent colour on dark green. */
  color: string;
}

/**
 * One idea orders the whole ladder: how big a character are you? It runs from
 * the extra who says what everyone says, up to the boss.
 */
export const TIERS: Tier[] = [
  { points: 10, name: "NPC", meaning: "The extra", blurb: "The line everybody says", color: "#b9c6d6" },
  { points: 15, name: "Oversmart", meaning: "Too clever", blurb: "Wrong, but too witty to ignore", color: "#ff9fc0" },
  { points: 30, name: "Mohalla Famous", meaning: "Local hero", blurb: "Good, but the whole street knows it", color: "#7cc8ff" },
  { points: 60, name: "Main Character", meaning: "The star", blurb: "Not many would think of this", color: "#c3a6ff" },
  { points: 85, name: "Baap Level", meaning: "The boss", blurb: "Almost nobody gets here", color: "#ffd257" },
  { points: 100, name: "One in a Pakrillion", meaning: "Legend", blurb: "The rarest answer there is", color: "#4dffb0" },
];

export const MISS: Tier = {
  points: 0,
  name: "Miss",
  meaning: "Miss",
  blurb: "The wind had other plans",
 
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

/** What a whole game earns. Oversmart is a joke answer, so it isn't a rank. */
export const RANKS: Rank[] = [
  { tier: tierFor(10), from: 0, line: "You said what everybody says. Tomorrow, surprise us." },
  { tier: tierFor(30), from: 150, line: "The mohalla knows you. The rest of Pakistan is next." },
  { tier: tierFor(60), from: 250, line: "The whole drama is about you now." },
  { tier: tierFor(85), from: 400, line: "Everyone else is taking notes." },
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
