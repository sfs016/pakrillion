import { fromDraft, type Draft } from "@/data/prompts/draft";
import { dateKey, dayNumber } from "@/lib/day";
import type { Prompt } from "@/lib/types";
import { candidates, matchAnswer, normalize } from "./match";

const CATEGORIES = ["food", "place", "sport", "culture", "fun", "world"];
const MIN_ANSWERS = 60;
const MIN_FINITE_ANSWERS = 25;

/** Mistakes that would make a question unfair or break grading. */
export function promptProblems(item: Prompt): string[] {
  const problems: string[] = [];
  if (item.gems.length !== 2) problems.push(`needs 2 gems, has ${item.gems.length}`);
  if (item.traps.length !== 3) problems.push(`needs 3 joke answers, has ${item.traps.length}`);
  for (const points of [10, 30, 60, 85]) {
    if (item.answers.filter((answer) => answer.points === points).length < 3) problems.push(`needs 3 or more ${points}-point answers`);
  }
  for (const gem of item.gems) if (!gem.fact || gem.fact.length <= 20) problems.push(`"${gem.name}" needs a fuller fact`);

  const owner = new Map<string, string>();
  const names = new Set<string>();
  for (const { candidate, spellings } of candidates(item)) {
    const name = normalize(candidate.name);
    if (names.has(name)) problems.push(`"${candidate.name}" is listed twice`);
    names.add(name);
    for (const spelling of spellings) {
      const key = normalize(spelling);
      const other = owner.get(key);
      if (!key) problems.push(`"${candidate.name}" has an empty spelling`);
      else if (other && other !== candidate.name) problems.push(`"${spelling}" is listed under ${other} and ${candidate.name}`);
      else owner.set(key, candidate.name);
    }
  }
  if (problems.length > 0) return problems;

  for (const { candidate, spellings } of candidates(item)) {
    for (const spelling of spellings) {
      const match = matchAnswer(item, spelling);
      if (match.type !== "exact" || match.candidate.name !== candidate.name) {
        problems.push(`"${spelling}" is graded as ${match.type === "none" ? "wrong" : match.candidate.name}, not ${candidate.name}`);
      }
    }
  }
  return problems;
}

const COMMON_WORDS = new Set("a an the name something someone in on of or at to that has is you your with for from pakistani pakistan any".split(" "));

function topic(question: string): Set<string> {
  return new Set(normalize(question).split(" ").filter((word) => !COMMON_WORDS.has(word)));
}

/** Questions already in the bank that ask nearly the same thing. */
export function similarQuestions(question: string, bank: readonly Prompt[]): string[] {
  const words = topic(question);
  return bank
    .filter((item) => {
      const other = topic(item.question);
      const shared = [...words].filter((word) => other.has(word)).length;
      return shared / Math.max(1, words.size + other.size - shared) >= 0.6;
    })
    .map((item) => item.question);
}

const isLink = (text: string | undefined) => /^https:\/\/\S+\.\S+/.test(text ?? "");

/** Everything that stops a draft from being approved, and what deserves a second look. */
export function checkDraft(draft: Draft, bank: readonly Prompt[]): { errors: string[]; warnings: string[] } {
  const errors: string[] = [];
  const warnings: string[] = [];
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(draft.id ?? "")) errors.push("id must be lower-case words joined by hyphens");
  if (bank.some((item) => item.id === draft.id)) errors.push("id is already in the bank");
  if (!CATEGORIES.includes(draft.category)) errors.push(`unknown category "${draft.category}"`);
  if (!draft.question?.startsWith("Name ") || draft.question.length > 90) errors.push('question must start with "Name" and stay under 90 letters');
  for (const key of ["gems", "traps", "chai", "galli", "hidden", "summit"] as const) {
    if (!draft[key]?.length) errors.push(`${key} is missing`);
  }
  if (errors.length > 0) return { errors, warnings };

  const item = fromDraft(draft);
  errors.push(...promptProblems(item));
  for (const [name, quip] of draft.traps) if (!quip) errors.push(`joke answer "${name}" has no comeback`);
  if (/[<>{}]|\[\d+\]/.test(JSON.stringify([draft.question, draft.gems, draft.traps, draft.chai, draft.galli, draft.hidden, draft.summit]).replace(/^\[|\]$/g, ""))) {
    errors.push("contains leftover markup");
  }
  if (!draft.open) {
    for (const [name, , source] of draft.gems) if (!isLink(source)) errors.push(`the fact about "${name}" has no source link`);
    if (!draft.sources?.some(isLink)) errors.push("the answer list has no source link");
  }
  const least = draft.finite ? MIN_FINITE_ANSWERS : MIN_ANSWERS;
  if (item.answers.length < least) errors.push(`has ${item.answers.length} answers and needs ${least}`);
  if (draft.on && (!/^\d{4}-\d\d-\d\d$/.test(draft.on) || draft.on <= dateKey(dayNumber()))) errors.push(`"on" must be a future date like 2027-08-14`);
  for (const other of similarQuestions(draft.question, bank)) warnings.push(`close to a question we have: ${other}`);
  if (draft.note) warnings.push(draft.note);
  return { errors, warnings };
}
