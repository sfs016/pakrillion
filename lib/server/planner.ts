import { ROUNDS_PER_DAY } from "@/lib/config";
import { dateKey } from "@/lib/day";
import type { Prompt } from "@/lib/types";
import type { Calendar } from "./schedule";

export const NEW_PER_DAY = 2;
export const PLAN_DAYS = 60;
/** Repeats wait this long while there is anything unplayed to use instead. */
export const REST_DAYS = 14;
/**
 * Today and the next days never change once planned: people may be mid-flight,
 * and Endless leaves out the days just ahead.
 */
export const FROZEN_DAYS = 4;
const MAX_PER_CATEGORY = 2;

export interface PlanInput {
  today: number;
  calendar: Calendar;
  /** Every daily prompt, in the order new ones should be introduced. */
  bank: readonly Prompt[];
  /** Question id to the one date it belongs to. */
  dated: ReadonlyMap<string, string>;
  /** Seven ids for a day the calendar never covered. */
  fallback: (day: number) => string[];
}

/**
 * Fills the calendar for the next PLAN_DAYS days. Each day gets its dated
 * questions, a few that have never been played, then the ones that have rested
 * longest. If too few are rested, more unplayed ones step in, from the back of
 * the bank so the front keeps its steady pace. The same input always gives the same plan.
 */
export function planCalendar({ today, calendar, bank, dated, fallback }: PlanInput): Calendar {
  const plan: Calendar = {};
  const lastPlayed = new Map<string, number>();
  const firstOpen = today + FROZEN_DAYS;
  for (let day = 1; day < firstOpen; day++) {
    const ids = calendar[dateKey(day)] ?? fallback(day);
    plan[dateKey(day)] = ids;
    for (const id of ids) lastPlayed.set(id, day);
  }

  for (let day = firstOpen; day < today + PLAN_DAYS; day++) {
    const date = dateKey(day);
    const picked = bank.filter((item) => dated.get(item.id) === date).slice(0, ROUNDS_PER_DAY);
    const free = bank.filter((item) => !dated.has(item.id));
    const fresh = free.filter((item) => !lastPlayed.has(item.id));
    const rested = free
      .filter((item) => lastPlayed.has(item.id))
      .sort((a, b) => lastPlayed.get(a.id)! - lastPlayed.get(b.id)!);

    const take = (from: readonly Prompt[], until: number, perCategory: number) => {
      for (const item of from) {
        if (picked.length >= until) return;
        const same = picked.filter((other) => other.category === item.category).length;
        if (!picked.includes(item) && same < perCategory) picked.push(item);
      }
    };
    // Spread new questions over different categories before doubling up.
    take(fresh, NEW_PER_DAY, 1);
    take(rested.filter((item) => day - lastPlayed.get(item.id)! >= REST_DAYS), ROUNDS_PER_DAY, MAX_PER_CATEGORY);
    take([...fresh].reverse(), ROUNDS_PER_DAY, MAX_PER_CATEGORY);
    take(rested, ROUNDS_PER_DAY, MAX_PER_CATEGORY);
    take([...rested, ...fresh], ROUNDS_PER_DAY, ROUNDS_PER_DAY);

    // Rotate, so the new questions don't always come first.
    const turn = day % picked.length;
    const ids = [...picked.slice(turn), ...picked.slice(0, turn)].map((item) => item.id);
    plan[date] = ids;
    for (const id of ids) lastPlayed.set(id, day);
  }
  return plan;
}
