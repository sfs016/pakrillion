import { describe, expect, it } from "vitest";
import calendar from "@/data/calendar.json";
import { approvedDrafts, dailyPrompts, getPrompt, handWritten, retired } from "@/data/prompts";
import type { Draft } from "@/data/prompts/draft";
import { ROUNDS_PER_DAY } from "@/lib/config";
import { dateKey } from "@/lib/day";
import { checkDraft } from "@/lib/server/check";
import { FROZEN_DAYS, NEW_PER_DAY, PLAN_DAYS, planCalendar } from "@/lib/server/planner";
import { dealPrompts } from "@/lib/server/schedule";
import type { Prompt } from "@/lib/types";

const list = (word: string, count: number) => Array.from({ length: count }, (_, i) => `${word}${"abcdefghijklmnopqrst"[i]}zorp`).join("; ");

const draft: Draft = {
  id: "test-question",
  category: "world",
  question: "Name a made-up planet",
  gems: [
    ["Glimmerfax", "A long enough fact about Glimmerfax.", "https://example.com/a"],
    ["Hollowbrook", "A long enough fact about Hollowbrook.", "https://example.com/b"],
  ],
  traps: [["Jokeworld", "Ha."], ["Punmoon", "Ha."], ["Quipstar", "Ha."]],
  chai: list("mel", 10),
  galli: list("tund", 15),
  hidden: list("vick", 20),
  summit: list("brog", 20),
  sources: ["https://example.com/list"],
};
const errorsFor = (change: Partial<Draft>) => checkDraft({ ...draft, ...change }, handWritten).errors.join("\n");

describe("draft checks", () => {
  it("passes a complete draft", () => expect(errorsFor({})).toBe(""));

  it.each([
    ["an id we have", { id: "pak-cities" }, /already in the bank/],
    ["a fact with no source", { gems: [["Glimmerfax", "A long enough fact about it."], draft.gems[1]] }, /no source link/],
    ["a thin list", { summit: list("brog", 4) }, /needs 60/],
    ["a repeated spelling", { hidden: `${draft.hidden}; Other|Glimmerfax` }, /listed under/],
    ["leftover markup", { chai: `${draft.chai}; Mars[12]` }, /markup/],
    ["a date in the past", { on: "2020-01-01" }, /future date/],
  ])("stops %s", (_, change, message) => expect(errorsFor(change as Partial<Draft>)).toMatch(message));

  it("points out a question we already ask", () => {
    expect(checkDraft({ ...draft, question: "Name a chemical element" }, handWritten).warnings.join()).toMatch(/close to/);
  });
});

describe("planner", () => {
  const extra = Array.from({ length: 12 }, (_, i) => ({ ...dailyPrompts[i], id: `new-${i}` }) as Prompt);
  const base = handWritten.filter((item) => item.pool === "daily");
  const fallback = (day: number) => dealPrompts(day).map((item) => item.id);
  const input = { today: 10, calendar: {}, bank: [...extra, ...base], dated: new Map<string, string>(), fallback };

  it("fills every day with seven different questions", () => {
    const plan = planCalendar(input);
    expect(Object.keys(plan)).toHaveLength(10 + PLAN_DAYS - 1);
    for (const ids of Object.values(plan)) expect(new Set(ids).size).toBe(ROUNDS_PER_DAY);
  });

  it("leaves today and the days just ahead alone, and then starts on new ones", () => {
    const plan = planCalendar(input);
    for (let day = 1; day < 10 + FROZEN_DAYS; day++) expect(plan[dateKey(day)]).toEqual(fallback(day));
    const isNew = (id: string) => id.startsWith("new-");
    expect(plan[dateKey(10 + FROZEN_DAYS)].filter(isNew).length).toBeGreaterThanOrEqual(NEW_PER_DAY);
    expect(planCalendar({ ...input, calendar: plan })).toEqual(plan);
  });

  it("never changes a day that was already played", () => {
    const first = planCalendar(input);
    const added = Array.from({ length: 14 }, (_, i) => ({ ...input.bank[0], id: `later-${i}` }) as Prompt);
    const later = planCalendar({ ...input, today: 30, calendar: first, bank: [...added, ...input.bank] });
    for (let day = 1; day < 30 + FROZEN_DAYS; day++) expect(later[dateKey(day)]).toEqual(first[dateKey(day)]);
  });

  it("plays a dated question on its date and no other", () => {
    const on = dateKey(30);
    const plan = planCalendar({ ...input, dated: new Map([["new-3", on]]) });
    expect(Object.keys(plan).filter((day) => plan[day].includes("new-3"))).toEqual([on]);
  });

  it("rests a question for at least five days", () => {
    const plan = planCalendar(input);
    const last = new Map<string, number>();
    Object.values(plan).forEach((ids, day) => {
      for (const id of ids) {
        if (last.has(id)) expect(day - last.get(id)!).toBeGreaterThanOrEqual(5);
        last.set(id, day);
      }
    });
  });
});

describe("published files", () => {
  // Days before the calendar starts are dealt from the hand-written daily questions, so adding,
  // removing or moving one would change days people already played. New ones go in approved.json.
  it("still deals the first days as they were played", () => {
    expect([1, 2, 3].map((day) => dealPrompts(day).map((item) => item.id))).toEqual([
      ["school-bag", "dramas", "abad", "capitals", "iftar", "srk-films", "mithai"],
      ["wedding", "drawing-room", "asia-countries", "bread-types", "historic-pak", "truck-art", "haggle"],
      ["fruit", "phone-apps", "sea-view", "test-centurions", "green-flags", "languages-pak", "singers"],
    ]);
  });

  it("only schedules questions that exist, seven different ones a day", () => {
    for (const [day, ids] of Object.entries(calendar as Record<string, string[]>)) {
      expect(new Set(ids).size, day).toBe(ROUNDS_PER_DAY);
      for (const id of ids) expect(getPrompt(id), `${day}: ${id}`).toBeDefined();
    }
  });

  it("keeps dated questions to their date", () => {
    for (const { id, on } of approvedDrafts) {
      if (on) for (const [day, ids] of Object.entries(calendar as Record<string, string[]>)) if (ids.includes(id)) expect(day).toBe(on);
    }
  });
});

describe("retired questions", () => {
  it("are real questions that still open on days already played", () => {
    for (const id of retired) expect(getPrompt(id), id).toBeDefined();
  });

  it("leave enough behind for a full week of different days", () => {
    expect(dailyPrompts.filter((item) => !retired.has(item.id)).length).toBeGreaterThanOrEqual(ROUNDS_PER_DAY * 6);
  });
});
