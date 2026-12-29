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
  /** Started after its day was over, so it leaves the streak alone. */
  late?: boolean;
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

/** Each Descent is kept under its own key, so a player can look back at it. */
const FLIGHT = "pakrillion:flight:";

/** Days with a saved flight, oldest first. */
function savedDays(): number[] {
  return Object.keys(localStorage)
    .filter((key) => key.startsWith(FLIGHT))
    .map((key) => Number(key.slice(FLIGHT.length)))
    .sort((a, b) => a - b);
}

function write(key: string, value: unknown): void {
  const text = JSON.stringify(value);
  try {
    localStorage.setItem(`pakrillion:${key}`, text);
  } catch {
    try {
      // Full storage: let go of the ten oldest flights.
      for (const day of savedDays().slice(0, 10)) localStorage.removeItem(`${FLIGHT}${day}`);
      localStorage.setItem(`pakrillion:${key}`, text);
    } catch {
      // Private browsing: the game still works, it just forgets.
    }
  }
}

export const saves = {
  settings: (): Settings => ({ ...DEFAULT_SETTINGS, ...read<Settings>("settings") }),
  saveSettings: (value: Settings) => write("settings", value),
  daily: (day: number): Flight | null => {
    // The first players had one slot, which the next day would overwrite.
    const single = read<Flight>("daily");
    if (single?.state?.day) {
      if (!read(`flight:${single.state.day}`)) write(`flight:${single.state.day}`, single);
      write("daily", null);
    }
    return read<Flight>(`flight:${day}`);
  },
  saveDaily: (value: Flight) => write(`flight:${value.state.day}`, value),
  clearDaily: (day: number) => write(`flight:${day}`, null),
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
