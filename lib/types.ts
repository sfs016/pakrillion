export type Category = "food" | "place" | "sport" | "culture" | "fun" | "world";
export type Pool = "daily" | "endless";
export type Mode = "daily" | "endless";

export interface Answer {
  name: string;
  aliases: string[];
  points: 10 | 30 | 60 | 85;
}
export interface Gem {
  name: string;
  aliases: string[];
  fact: string;
}
export interface Trap {
  name: string;
  aliases: string[];
  quip: string;
}
export interface Prompt {
  id: string;
  category: Category;
  question: string;
  gems: Gem[];
  traps: Trap[];
  answers: Answer[];
  open: boolean;
  pool: Pool;
}

export type Points = 0 | 10 | 15 | 30 | 60 | 85 | 100;

/** What the browser is told about a round before it is answered. */
export interface PublicRound {
  index: number;
  promptId: string;
  category: Category;
  question: string;
  /** Milliseconds left on the server's clock. */
  /** Until the round ends, reading time included. */
  remainingMs: number;
  /** Reading time left before the clock starts. */
  readMs: number;
}

export interface RevealedGem {
  name: string;
  fact: string;
}

/** How many players of the same Descent gave the same answer, this one included. */
export interface Crowd {
  same: number;
  players: number;
}

export interface RoundResult {
  index: number;
  promptId: string;
  question: string;
  /** What the player typed, or null on a timeout. */
  typed: string | null;
  /** The canonical answer it was counted as, when that adds information. */
  countedAs: string | null;
  points: Points;
  quip: string | null;
  /** The fact, when the player found a gem. */
  fact: string | null;
  revealedGem: RevealedGem;
  /** A few answers from each band, for the "what else counted" list. */
  examples: { points: Points; names: string[] }[];
  /** Share of real players who gave this answer; null until enough have played. */
  rarityPercent: number | null;
  /** Null without a store, and for misses. */
  crowd: Crowd | null;
  /** Answers rejected earlier in the round. The browser fills this in. */
  tried?: string[];
}

export interface GameState {
  mode: Mode;
  day: number;
  /** Rounds finished so far. */
  played: number;
  score: number;
  lives: number;
  meter: number;
  over: boolean;
}

export interface SessionResponse {
  token: string;
  state: GameState;
}
export interface NextResponse {
  token: string;
  state: GameState;
  round: PublicRound;
}
export type GradeResponse =
  | { status: "retry"; message: string }
  | { status: "suggest"; token: string; suggestion: string; remainingMs: number }
  | {
      status: "done";
      token: string;
      state: GameState;
      result: RoundResult;
      lifeRestored: boolean;
      /** Final standing, on the last daily round. */
      standing: Standing | null;
    };

export interface Standing {
  percentile: number;
  /** Players in each of 14 bands of 50 points. */
  curve: number[];
  /** "estimate" is a model; "players" is real results. */
  source: "estimate" | "players";
  players: number;
}

export interface AnswerStat {
  name: string;
  points: Points;
  percent: number;
}
export interface QuestionStats {
  promptId: string;
  players: number;
  missPercent: number;
  /** The most common accepted answers. */
  top: AnswerStat[];
  /** The least common accepted answer outside the top ones. */
  rarest: { name: string; points: Points; count: number } | null;
}
/** How everyone did on one Descent. */
export interface DayStats {
  day: number;
  /** Players who finished. */
  players: number;
  /** Average score in points. */
  average: number;
  /** Players in each of 14 bands of 50 points. */
  curve: number[];
  questions: QuestionStats[];
}

/** An answer waiting on the review page. */
export interface ReviewItem {
  promptId: string;
  text: string;
  note: string | null;
  /** Flights that asked for it to count. */
  flags: number;
  /** Times it was typed and rejected. */
  misses: number;
  /** A listed answer it nearly matches. */
  closeTo: string | null;
}
export interface ReviewQueue {
  items: ReviewItem[];
  questions: Record<string, { question: string; answers: { name: string; points: Points }[] }>;
  added: { promptId: string; question: string; spelling: string; name: string; points: Points | null }[];
}
