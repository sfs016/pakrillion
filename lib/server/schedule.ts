import "server-only";
import calendarFile from "@/data/calendar.json";
import { dailyPrompts, endlessPrompts, getPrompt, handWritten } from "@/data/prompts";
import { ROUNDS_PER_DAY } from "@/lib/config";
import { dateKey } from "@/lib/day";
import type { Prompt } from "@/lib/types";

/** Small seeded generator (mulberry32), so every server deals the same cards. */
export function seededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let mixed = state;
    mixed = Math.imul(mixed ^ (mixed >>> 15), mixed | 1);
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4_294_967_296;
  };
}

export function shuffle<T>(items: readonly T[], random: () => number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/** Date ("2027-01-05") to its seven question ids. Written by `npm run questions`. */
export type Calendar = Record<string, string[]>;
const calendar: Calendar = calendarFile;

/** What dates outside the calendar fall back to. Approvals never change it. */
const dealt = handWritten.filter((item) => item.pool === "daily");
export const CYCLE_DAYS = Math.floor(dealt.length / ROUNDS_PER_DAY);

/** Deals prompts category by category so each day gets a mix. */
function dealByCategory(pool: readonly Prompt[], days: number, random: () => number): Prompt[][] {
  const grouped = shuffle(pool, random).sort((a, b) => a.category.localeCompare(b.category));
  const hands: Prompt[][] = Array.from({ length: days }, () => []);
  grouped.slice(0, days * ROUNDS_PER_DAY).forEach((item, index) => hands[index % days].push(item));
  return hands.map((hand) => shuffle(hand, random));
}

/** The seven prompts for a Descent: the calendar's, or dealt if it has none. */
export function promptsForDay(day: number): Prompt[] {
  const planned = calendar[dateKey(day)]?.map(getPrompt).filter((item) => item !== undefined);
  return planned?.length === ROUNDS_PER_DAY ? planned : dealPrompts(day);
}

/**
 * Deals a day from the hand-written questions. Every prompt appears once per cycle. Each
 * half of the bank stays in its half of the cycle and is re-dealt every time,
 * so sets change but a prompt can't come back within a few days.
 */
export function dealPrompts(day: number): Prompt[] {
  const cycle = Math.floor((day - 1) / CYCLE_DAYS);
  const dayInCycle = (day - 1) % CYCLE_DAYS;
  const firstHalfDays = Math.ceil(CYCLE_DAYS / 2);

  const fixed = dealByCategory(dealt, CYCLE_DAYS, seededRandom(0x5041_4b31));
  const inFirstHalf = dayInCycle < firstHalfDays;
  const half = (inFirstHalf ? fixed.slice(0, firstHalfDays) : fixed.slice(firstHalfDays)).flat();
  const halfDays = inFirstHalf ? firstHalfDays : CYCLE_DAYS - firstHalfDays;
  const hands = dealByCategory(half, halfDays, seededRandom(0x4b32 + cycle * 2 + (inFirstHalf ? 0 : 1)));
  return hands[inFirstHalf ? dayInCycle : dayInCycle - firstHalfDays];
}

/** How far back Endless looks for daily prompts it may reuse. */
const LOOK_BACK_DAYS = 60;
/** Today and the next two days stay out of Endless. */
export const ENDLESS_AHEAD_DAYS = 3;

/**
 * Prompts Endless may deal: its own pool, plus daily prompts already used.
 * Nothing from today or the next two days, so Endless never spoils a Daily.
 */
export function endlessPool(day: number): Prompt[] {
  const seen = new Set<string>();
  for (let past = Math.max(1, day - LOOK_BACK_DAYS); past < day; past++) {
    for (const item of promptsForDay(past)) seen.add(item.id);
  }
  for (let ahead = 0; ahead < ENDLESS_AHEAD_DAYS; ahead++) {
    for (const item of promptsForDay(day + ahead)) seen.delete(item.id);
  }
  return [...endlessPrompts, ...dailyPrompts.filter((item) => seen.has(item.id))];
}

/** The nth Endless prompt for a run. The pool reshuffles when it runs out. */
export function endlessPrompt(day: number, seed: number, index: number): Prompt {
  const pool = endlessPool(day);
  const lap = Math.floor(index / pool.length);
  return shuffle(pool, seededRandom(seed + lap * 7919))[index % pool.length];
}
