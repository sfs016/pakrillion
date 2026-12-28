import "server-only";
import type { Points, Prompt } from "@/lib/types";

export interface Candidate {
  name: string;
  points: Points;
  kind: "answer" | "trap" | "gem";
  quip: string | null;
  fact: string | null;
}

export type Match =
  | { type: "exact"; candidate: Candidate }
  | { type: "suggest"; candidate: Candidate; label: string }
  | { type: "none" };

const FILLER = new Set(["a", "an", "the", "some", "my", "of"]);

/** Lower-case, strip accents and punctuation, collapse spaces. */
export function normalize(input: string): string {
  return input
    .normalize("NFKD")
    .replace(/[\u0300-\u036f\u064b-\u065f\u0670]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/['’`‘]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim()
    .replace(/\s+/g, " ");
}

function withoutFiller(text: string): string {
  const words = text.split(" ");
  const kept = words.filter((word) => !FILLER.has(word));
  return kept.length > 0 ? kept.join(" ") : text;
}

/**
 * Folds the usual Roman Urdu spelling choices together, so "biriyani",
 * "bryani" and "biryaani" agree while "Multan" and "Sultan" stay apart.
 */
export function soundKey(text: string): string {
  return withoutFiller(text)
    .split(" ")
    .map((word) =>
      word
        .replace(/ph/g, "f")
        .replace(/gh/g, "g")
        .replace(/kh/g, "k")
        .replace(/ck/g, "k")
        .replace(/q/g, "k")
        .replace(/w/g, "v")
        .replace(/ee|ea|ie|ey|ei/g, "i")
        .replace(/oo|ou/g, "u")
        .replace(/ay|ai/g, "e")
        .replace(/aa/g, "a")
        .replace(/iy/g, "y")
        .replace(/y(?=[aeiou])/g, "y")
        .replace(/(.)\1+/g, "$1")
        .replace(/(?<=[aeiou])h$/g, "")
        .replace(/(?<=..)y$/g, "i"),
    )
    .join("");
}

/** Edit distance where swapping two neighbouring letters counts as one slip. */
export function editDistance(a: string, b: string, limit: number): number {
  if (Math.abs(a.length - b.length) > limit) return limit + 1;
  let beforeLast: number[] = [];
  let last = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    let best = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let value = Math.min(last[j] + 1, row[j - 1] + 1, last[j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        value = Math.min(value, beforeLast[j - 2] + 1);
      }
      row.push(value);
      best = Math.min(best, value);
    }
    if (best > limit) return limit + 1;
    beforeLast = last;
    last = row;
  }
  return last[b.length];
}

/** How many slips to forgive. Short words get none: too many real neighbours. */
export function tolerance(length: number): number {
  if (length <= 4) return 0;
  if (length <= 7) return 1;
  return 2;
}

const URDU_CONSONANTS: Record<string, string> = {
  ب: "b", پ: "p", ت: "t", ٹ: "t", ث: "s", ج: "j", چ: "c", ح: "h", خ: "k", د: "d", ڈ: "d", ذ: "z",
  ر: "r", ڑ: "r", ز: "z", ژ: "z", س: "s", ش: "S", ص: "s", ض: "z", ط: "t", ظ: "z", غ: "g", ف: "f",
  ق: "k", ک: "k", ك: "k", گ: "g", ل: "l", م: "m", ن: "n",
};

/** Consonant outline of an answer typed in Urdu script. */
function urduOutline(text: string): string {
  return Array.from(text, (letter) => URDU_CONSONANTS[letter] ?? "").join("").replace(/(.)\1+/g, "$1");
}

/** The same outline from the Roman spelling. */
function romanOutline(text: string): string {
  return text
    .replace(/ /g, "")
    .replace(/sh/g, "S")
    .replace(/ch/g, "c")
    .replace(/ph/g, "f")
    .replace(/q|x/g, "k")
    .replace(/([bdgkjtpr])h/g, "$1")
    .replace(/[aeiouywvh]/g, "")
    .replace(/(.)\1+/g, "$1");
}

interface Entry {
  key: string;
  bare: string;
  sound: string;
  outline: string;
  words: string[];
  /** The spelling as shown to a player. */
  label: string;
  candidate: Candidate;
}

const indexes = new Map<string, Entry[]>();

export function candidates(prompt: Prompt): { candidate: Candidate; spellings: string[] }[] {
  return [
    ...prompt.gems.map((gem) => ({
      candidate: { name: gem.name, points: 100 as const, kind: "gem" as const, quip: null, fact: gem.fact },
      spellings: [gem.name, ...gem.aliases],
    })),
    ...prompt.traps.map((trap) => ({
      candidate: { name: trap.name, points: 15 as const, kind: "trap" as const, quip: trap.quip, fact: null },
      spellings: [trap.name, ...trap.aliases],
    })),
    ...prompt.answers.map((answer) => ({
      candidate: { name: answer.name, points: answer.points, kind: "answer" as const, quip: null, fact: null },
      spellings: [answer.name, ...answer.aliases],
    })),
  ];
}

function indexFor(prompt: Prompt): Entry[] {
  const cached = indexes.get(prompt.id);
  if (cached) return cached;
  const entries: Entry[] = [];
  for (const { candidate, spellings } of candidates(prompt)) {
    for (const spelling of spellings) {
      const key = normalize(spelling);
      if (!key) continue;
      const bare = withoutFiller(key);
      entries.push({ key, bare, sound: soundKey(key), outline: romanOutline(key), words: bare.split(" "), label: titleCase(spelling), candidate });
    }
  }
  indexes.set(prompt.id, entries);
  return entries;
}

function titleCase(text: string): string {
  return /[A-Z]/.test(text) ? text : text.replace(/(^|[\s-])(\p{L})/gu, (_, gap, letter) => gap + letter.toUpperCase());
}

function suggest(entry: Entry): Match {
  return { type: "suggest", candidate: entry.candidate, label: entry.label };
}

/** The single candidate all entries agree on, or null. */
function agreed(entries: Entry[]): Candidate | null {
  if (entries.length === 0) return null;
  const [first] = entries;
  return entries.every((entry) => entry.candidate === first.candidate) ? first.candidate : null;
}

function singular(text: string): string {
  return text.length > 4 && /[^s]s$/.test(text) ? text.slice(0, -1) : text;
}

function containsPhrase(words: string[], phrase: string[]): boolean {
  if (phrase.length > words.length) return false;
  for (let start = 0; start + phrase.length <= words.length; start++) {
    if (phrase.every((word, offset) => singular(words[start + offset]) === singular(word))) return true;
  }
  return false;
}

export function matchAnswer(prompt: Prompt, input: string): Match {
  const key = normalize(input);
  if (!key) return { type: "none" };
  const entries = indexFor(prompt);
  const bare = withoutFiller(key);

  const exact =
    entries.find((entry) => entry.key === key) ??
    entries.find((entry) => entry.bare === bare) ??
    entries.find((entry) => singular(entry.bare) === singular(bare)) ??
    entries.find((entry) => entry.bare.replace(/ /g, "") === bare.replace(/ /g, ""));
  if (exact) return { type: "exact", candidate: exact.candidate };

  // Same word, different Roman spelling. Very short keys collide too easily.
  const sound = soundKey(key);
  if (sound.length >= 4) {
    const heard = agreed(entries.filter((entry) => entry.sound === sound));
    if (heard) return { type: "exact", candidate: heard };
  }

  // "Sorry sir, there was a VIP movement" contains a known excuse. The longest phrase wins.
  const words = bare.split(" ");
  const contained = entries
    .filter((entry) => entry.bare.length >= 3 && containsPhrase(words, entry.words))
    .sort((a, b) => b.bare.length - a.bare.length);
  if (contained.length > 0) {
    return prompt.open ? { type: "exact", candidate: contained[0].candidate } : suggest(contained[0]);
  }

  const outline = urduOutline(input);
  if (outline.length >= 2) {
    const read = entries.filter((entry) => entry.outline === outline);
    if (agreed(read)) return suggest(read[0]);
  }

  // A near miss is offered, never assumed, so a typo can't turn into a different answer.
  let closest: Entry[] = [];
  let distance = tolerance(bare.length);
  if (distance > 0) {
    for (const entry of entries) {
      if (tolerance(entry.bare.length) === 0) continue;
      const found = editDistance(bare, entry.bare, distance);
      if (found < distance) {
        distance = found;
        closest = [entry];
      } else if (found === distance) {
        closest.push(entry);
      }
    }
  }
  return agreed(closest) ? suggest(closest[0]) : { type: "none" };
}
