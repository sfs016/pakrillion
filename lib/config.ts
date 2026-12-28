/** The public address, for link previews. Override with NEXT_PUBLIC_SITE_URL when the game moves. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://pakrillion.vercel.app";

/** Game rules that both the browser and the server need. Change them here. */
export const ROUNDS_PER_DAY = 7;
export const ROUND_MS = 25_000;
/** Time to read the question before the clock starts. Answers already count. */
export const READ_MS = 3_000;
/** Allowance for a slow mobile connection before an answer counts as late. */
export const LATE_GRACE_MS = 4_000;
/** Extra time given once per round while the player decides on "Did you mean?" */
export const SUGGEST_BONUS_MS = 8_000;
export const MAX_ANSWER_LENGTH = 60;
/** Longest explanation sent with a suggested answer. */
export const MAX_NOTE_LENGTH = 200;
export const METRES_PER_POINT = 10;
export const MAX_DEPTH = 7_000;
export const ENDLESS_LIVES = 3;
export const ENDLESS_METER = 250;

/** Descent #1. The day rolls over at midnight in Pakistan (UTC+5, no DST). */
export const FIRST_DAY = "2026-12-28";
export const DAY_OFFSET_HOURS = 5;
