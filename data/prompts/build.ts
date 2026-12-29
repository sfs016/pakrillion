import type { Answer, Category, Gem, Pool, Prompt, Trap } from "@/lib/types";

/** Splits "Canonical|alias|alias; Next one" into answers for one points band. */
function band(points: Answer["points"], source: string): Answer[] {
  return source
    .split(";")
    .map((entry) => entry.trim())
    .filter(Boolean)
    .map((entry) => {
      const [name, ...aliases] = entry.split("|").map((part) => part.trim());
      return { name, aliases, points };
    });
}

function named(source: string): { name: string; aliases: string[] } {
  const [name, ...aliases] = source.split("|").map((part) => part.trim());
  return { name, aliases };
}

export interface PromptSource {
  /** Each gem: ["Name|alias", "one-line fun fact"] */
  gems: [string, string][];
  /** Each trap: ["Name|alias", "witty comeback"] */
  traps: [string, string][];
  /** 10 points: the first things everyone says */
  chai: string;
  /** 30 points: the second wave */
  galli: string;
  /** 60 points: uncommon */
  hidden: string;
  /** 85 points: obscure */
  summit: string;
  /**
   * Open-ended prompts ("an excuse for being late") accept an answer when it
   * contains a known phrase, because nobody phrases an excuse the same way.
   */
  open?: boolean;
  /** Daily prompts rotate; endless prompts never appear in a Daily Descent. */
  pool?: Pool;
}

export function prompt(id: string, category: Category, question: string, source: PromptSource): Prompt {
  const gems: Gem[] = source.gems.map(([name, fact]) => ({ ...named(name), fact }));
  const traps: Trap[] = source.traps.map(([name, quip]) => ({ ...named(name), quip }));
  return {
    id,
    category,
    question,
    gems,
    traps,
    answers: [
      ...band(10, source.chai),
      ...band(30, source.galli),
      ...band(60, source.hidden),
      ...band(85, source.summit),
    ],
    open: source.open ?? false,
    pool: source.pool ?? "daily",
  };
}
