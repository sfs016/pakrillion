import { describe, expect, it } from "vitest";
import { dailyPrompts, endlessPrompts, prompts } from "@/data/prompts";
import { candidates, matchAnswer, normalize } from "@/lib/server/match";

describe("question bank", () => {
  it("has the planned number of prompts with unique ids", () => {
    expect(dailyPrompts).toHaveLength(56);
    expect(endlessPrompts).toHaveLength(14);
    expect(new Set(prompts.map((item) => item.id)).size).toBe(prompts.length);
  });

  it.each(prompts.map((item) => [item.id, item] as const))("%s is complete", (_, item) => {
    expect(item.gems).toHaveLength(2);
    expect(item.traps).toHaveLength(3);
    expect(item.answers.length).toBeGreaterThanOrEqual(25);
    for (const points of [10, 30, 60, 85]) {
      expect(item.answers.filter((answer) => answer.points === points).length).toBeGreaterThanOrEqual(3);
    }
    for (const gem of item.gems) expect(gem.fact.length).toBeGreaterThan(20);
  });

  it("never repeats an answer inside a prompt", () => {
    const repeats = prompts.flatMap((item) => {
      const names = candidates(item).map((entry) => normalize(entry.candidate.name));
      return names.filter((name, index) => names.indexOf(name) !== index).map((name) => `${item.id}: ${name}`);
    });
    expect(repeats).toEqual([]);
  });

  it("never lists one spelling under two different answers", () => {
    const clashes: string[] = [];
    for (const item of prompts) {
      const owner = new Map<string, string>();
      for (const { candidate, spellings } of candidates(item)) {
        for (const spelling of spellings) {
          const key = normalize(spelling);
          const other = owner.get(key);
          if (other && other !== candidate.name) clashes.push(`${item.id}: "${key}" = ${other} / ${candidate.name}`);
          owner.set(key, candidate.name);
        }
      }
    }
    expect(clashes).toEqual([]);
  });

  it("grades every listed spelling as its own answer", () => {
    const wrong: string[] = [];
    for (const item of prompts) {
      for (const { candidate, spellings } of candidates(item)) {
        for (const spelling of spellings) {
          const match = matchAnswer(item, spelling);
          if (match.type !== "exact" || match.candidate.name !== candidate.name) wrong.push(`${item.id}: ${spelling}`);
        }
      }
    }
    expect(wrong).toEqual([]);
  });
});
