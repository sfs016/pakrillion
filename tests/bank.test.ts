import { describe, expect, it } from "vitest";
import { dailyPrompts, endlessPrompts, prompts } from "@/data/prompts";
import { promptProblems } from "@/lib/server/check";

describe("question bank", () => {
  it("has enough prompts, with unique ids", () => {
    expect(dailyPrompts.length).toBeGreaterThanOrEqual(56);
    expect(endlessPrompts.length).toBeGreaterThanOrEqual(14);
    expect(new Set(prompts.map((item) => item.id)).size).toBe(prompts.length);
  });

  it.each(prompts.map((item) => [item.id, item] as const))("%s is complete and grades every spelling as its own answer", (_, item) => {
    expect(promptProblems(item)).toEqual([]);
    expect(item.answers.length).toBeGreaterThanOrEqual(25);
  });
});
