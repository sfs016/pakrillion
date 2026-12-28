import type { GameState, PublicRound, RoundResult, Standing } from "./types";
import type { ZoneId } from "./zones";

export interface Settings {
  zone: ZoneId;
  muted: boolean;
  retry: boolean;
  /** Holds the backdrop still. */
  calm: boolean;
  /** Adds the game's address to shared results. */
  link: boolean;
}
export interface Flight {
  token: string;
  state: GameState;
  round: PublicRound | null;
  results: RoundResult[];
  standing: Standing | null;
}
export interface PlayerRecord {
  lastDay: number;
  streak: number;
  bestStreak: number;
  bestDaily: number;
  flights: number;
  bestEndless: number;
  /** The latest Daily scores, newest last. */
  recent: number[];
}

export const DEFAULT_SETTINGS: Settings = { zone: "k2", muted: false, retry: true, calm: false, link: true };
export const EMPTY_RECORD: PlayerRecord = { lastDay: 0, streak: 0, bestStreak: 0, bestDaily: 0, flights: 0, bestEndless: 0, recent: [] };

function read<T>(key: string): T | null {
  try {
    const text = localStorage.getItem(`pakrillion:${key}`);
    return text ? (JSON.parse(text) as T) : null;
  } catch {
    return null;
  }
}

function write(key: string, value: unknown): void {
  try {
    localStorage.setItem(`pakrillion:${key}`, JSON.stringify(value));
  } catch {
    // Private browsing or full storage: the game still works, it just forgets.
  }
}

export const saves = {
  settings: (): Settings => ({ ...DEFAULT_SETTINGS, ...read<Settings>("settings") }),
  saveSettings: (value: Settings) => write("settings", value),
  daily: (day: number): Flight | null => {
    const flight = read<Flight>("daily");
    return flight?.state?.day === day ? flight : null;
  },
  saveDaily: (value: Flight) => write("daily", value),
  clearDaily: () => write("daily", null),
  record: (): PlayerRecord => ({ ...EMPTY_RECORD, ...read<PlayerRecord>("record") }),
  saveRecord: (value: PlayerRecord) => write("record", value),
};

/** Adds a finished Daily to the player's record. Counting twice is harmless. */
export function withDaily(record: PlayerRecord, day: number, score: number): PlayerRecord {
  if (record.lastDay >= day) return record;
  const streak = record.lastDay === day - 1 ? record.streak + 1 : 1;
  return {
    ...record,
    lastDay: day,
    streak,
    bestStreak: Math.max(record.bestStreak, streak),
    bestDaily: Math.max(record.bestDaily, score),
    flights: record.flights + 1,
    recent: [...record.recent, score].slice(-30),
  };
}
