import { DAY_OFFSET_HOURS, FIRST_DAY } from "./config";

const DAY_MS = 86_400_000;
const OFFSET_MS = DAY_OFFSET_HOURS * 3_600_000;

/** Descent number for a moment in time; the first day is 1. */
export function dayNumber(now: number = Date.now()): number {
  const today = Math.floor((now + OFFSET_MS) / DAY_MS);
  const first = Math.floor(Date.parse(`${FIRST_DAY}T00:00:00Z`) / DAY_MS);
  return Math.max(1, today - first + 1);
}

/** Milliseconds until the next Descent opens. */
export function msUntilNextDay(now: number = Date.now()): number {
  return DAY_MS - ((now + OFFSET_MS) % DAY_MS);
}

/** "28 Dec 2026" for a Descent number. */
export function dayLabel(day: number): string {
  const date = new Date(Date.parse(`${FIRST_DAY}T00:00:00Z`) + (day - 1) * DAY_MS);
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

/** "2026-12-28" for a Descent number; how the question calendar names days. */
export function dateKey(day: number): string {
  return new Date(Date.parse(`${FIRST_DAY}T00:00:00Z`) + (day - 1) * DAY_MS).toISOString().slice(0, 10);
}
