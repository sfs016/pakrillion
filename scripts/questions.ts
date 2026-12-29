/**
 * Checks, reviews, approves and schedules new questions.
 *
 *   npm run questions -- check drafts.json
 *   npm run questions -- review drafts.json review.html
 *   npm run questions -- approve drafts.json id-one id-two   (or --all)
 *   npm run questions -- plan
 *   npm run questions -- status
 *
 * Planning starts from the calendar players see now, on the live branch, so run
 * `git fetch` first. Set LIVE_REF if that is not origin/build-game.
 */
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { approvedDrafts, dailyPrompts, handWritten, prompts, retired } from "@/data/prompts";
import { fromDraft, type Draft } from "@/data/prompts/draft";
import { dateKey, dayNumber } from "@/lib/day";
import { checkDraft } from "@/lib/server/check";
import { FROZEN_DAYS, NEW_PER_DAY, planCalendar } from "@/lib/server/planner";
import { dealPrompts, type Calendar } from "@/lib/server/schedule";
import { reviewPage } from "./review-page";

const DATA = path.resolve(import.meta.dirname, "../data");
const APPROVED = path.join(DATA, "approved.json");
const CALENDAR = path.join(DATA, "calendar.json");

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

function readDrafts(file: string | undefined): Draft[] {
  if (!file) fail("Name the drafts file.");
  const drafts = JSON.parse(readFileSync(file, "utf8"));
  if (!Array.isArray(drafts)) fail(`${file} should hold a list of questions.`);
  return drafts;
}

/** Checks each draft against the bank and the drafts before it. */
function checkAll(drafts: Draft[]) {
  const bank = [...prompts];
  return drafts.map((draft) => {
    const result = checkDraft(draft, bank);
    if (result.errors.length === 0) bank.push(fromDraft(draft));
    return { draft, ...result };
  });
}

/** Spread out for questions, one line per day for the calendar, so changes are easy to read. */
function writeJson(file: string, value: unknown) {
  const text = Array.isArray(value)
    ? JSON.stringify(value, null, 2)
    : `{\n${Object.entries(value as Calendar).map(([day, ids]) => `  ${JSON.stringify(day)}: ${JSON.stringify(ids)}`).join(",\n")}\n}`;
  writeFileSync(file, `${text}\n`);
}

/**
 * What players see today. A plan that was never merged must not count as the
 * past: earlier days stay playable, so they have to keep the questions they had.
 */
function liveCalendar(): Calendar {
  const ref = process.env.LIVE_REF ?? "origin/build-game";
  const git = (...args: string[]) => execFileSync("git", args, { cwd: DATA, encoding: "utf8" });
  try {
    git("rev-parse", "--verify", "--quiet", `${ref}^{commit}`);
  } catch {
    fail(`Can't find ${ref}. Run git fetch, or set LIVE_REF to the live branch.`);
  }
  const listed = git("ls-tree", "--full-tree", "--name-only", ref, "data/calendar.json").trim();
  return listed ? JSON.parse(git("show", `${ref}:data/calendar.json`)) : {};
}

function plan(approved: Draft[]) {
  const calendar = liveCalendar();
  const next = planCalendar({
    today: dayNumber(),
    calendar,
    // Approved questions lead; the hand-written ones fill in behind them.
    bank: [...approved.map(fromDraft), ...handWritten.filter((item) => item.pool === "daily")].filter((item) => !retired.has(item.id)),
    dated: new Map(approved.flatMap((draft) => (draft.on ? [[draft.id, draft.on] as const] : []))),
    fallback: (day) => dealPrompts(day).map((item) => item.id),
  });
  writeJson(CALENDAR, next);
  const first = approved.map((draft) => [draft.id, Object.keys(next).find((day) => next[day].includes(draft.id))] as const);
  return { days: Object.keys(next).length, first };
}

function remindToMerge() {
  console.log(`Merge this before ${dateKey(dayNumber() + FROZEN_DAYS)} begins. If you can't, run plan again first, or days already played would change.`);
}

const [command, file, ...rest] = process.argv.slice(2);

if (command === "check") {
  const results = checkAll(readDrafts(file));
  for (const { draft, errors, warnings } of results) {
    console.log(`${errors.length ? "✗" : "✓"} ${draft.id}: ${draft.question}`);
    for (const line of errors) console.log(`    fix: ${line}`);
    for (const line of warnings) console.log(`    look: ${line}`);
  }
  if (results.some((result) => result.errors.length > 0)) process.exit(1);
} else if (command === "review") {
  const [out] = rest;
  if (!out) fail("Name the page to write, such as review.html.");
  const results = checkAll(readDrafts(file));
  const broken = results.filter((result) => result.errors.length > 0);
  if (broken.length) fail(`Fix these first: ${broken.map((result) => result.draft.id).join(", ")}`);
  writeFileSync(out, reviewPage(results));
  console.log(`Wrote ${out} with ${results.length} questions.`);
} else if (command === "approve") {
  const drafts = readDrafts(file);
  if (rest.length === 0) fail("List the ids to approve, or --all.");
  const all = rest.includes("--all");
  const missing = rest.filter((id) => id !== "--all" && !drafts.some((draft) => draft.id === id));
  if (missing.length) fail(`Not in ${file}: ${missing.join(", ")}`);
  const chosen = drafts.filter((draft) => all || rest.includes(draft.id));
  const broken = checkAll(chosen).filter((result) => result.errors.length > 0);
  for (const { draft, errors } of broken) console.error(`✗ ${draft.id}: ${errors.join("; ")}`);
  if (broken.length) fail("Nothing was approved.");
  const approved = [...approvedDrafts, ...chosen];
  writeJson(APPROVED, approved);
  const { first } = plan(approved);
  for (const [id, day] of first.slice(-chosen.length)) console.log(`✓ ${id} first plays ${day ?? "after the planned days"}`);
  remindToMerge();
} else if (command === "plan") {
  console.log(`Planned ${plan(approvedDrafts).days} days.`);
  remindToMerge();
} else if (command === "status") {
  const calendar: Calendar = JSON.parse(readFileSync(CALENDAR, "utf8"));
  const today = dateKey(dayNumber());
  const played = new Set(Object.entries(calendar).filter(([day]) => day <= today).flatMap(([, ids]) => ids));
  const waiting = dailyPrompts.filter((item) => !played.has(item.id) && !retired.has(item.id));
  const last = Object.keys(calendar).at(-1);
  console.log(`${dailyPrompts.length} daily questions, ${waiting.length} not played yet, about ${Math.floor(waiting.length / NEW_PER_DAY)} days of new ones.`);
  console.log(last ? `Planned until ${last}.` : "Nothing planned yet.");
} else {
  fail("Use check, review, approve, plan or status.");
}
