import { afterEach, describe, expect, it, vi } from "vitest";
import { handWritten } from "@/data/prompts";
import { READ_MS, ROUND_MS } from "@/lib/config";
import { dayNumber, msUntilNextDay } from "@/lib/day";
import { currentPrompt, gradeRound, nextRound, startSession } from "@/lib/server/game";
import { CYCLE_DAYS, dealPrompts, endlessPool, promptsForDay } from "@/lib/server/schedule";
import { percentileOf } from "@/lib/server/standing";
import { seal, unseal } from "@/lib/server/token";
import type { Mode } from "@/lib/types";
import { rankFor } from "@/lib/tiers";

const NOW = Date.parse("2026-12-30T10:00:00Z");

async function open(token: string, at = NOW) {
  const next = await nextRound(token, at);
  return { ...next, prompt: currentPrompt(unseal(next.token)!) };
}

async function play(mode: Mode, choose: (prompt: ReturnType<typeof currentPrompt>, index: number) => string | null) {
  let { token } = startSession(mode, NOW);
  const results = [];
  for (let index = 0; index < 60; index++) {
    const round = await open(token);
    const graded = await gradeRound({ token: round.token, answer: choose(round.prompt, index) }, NOW + 1_000);
    if (graded.status !== "done") throw new Error(graded.status);
    results.push(graded);
    token = graded.token;
    if (graded.state.over) break;
  }
  return results;
}

describe("day", () => {
  it("rolls over at midnight in Pakistan", () => {
    expect(dayNumber(Date.parse("2026-12-28T18:59:59Z"))).toBe(1);
    expect(dayNumber(Date.parse("2026-12-28T19:00:00Z"))).toBe(2);
    expect(msUntilNextDay(Date.parse("2026-12-28T18:59:00Z"))).toBe(60_000);
  });
});

describe("schedule", () => {
  it("deals seven prompts, the same for everyone", () => {
    expect(promptsForDay(3)).toHaveLength(7);
    expect(promptsForDay(3).map((item) => item.id)).toEqual(promptsForDay(3).map((item) => item.id));
  });

  it("deals every hand-written prompt once per cycle, with a gap before repeats", () => {
    for (const cycle of [0, 1, 5]) {
      const ids = Array.from({ length: CYCLE_DAYS }, (_, i) => dealPrompts(cycle * CYCLE_DAYS + i + 1))
        .flat()
        .map((item) => item.id);
      expect(new Set(ids).size).toBe(handWritten.filter((item) => item.pool === "daily").length);
    }
    const lastSeen = new Map<string, number>();
    for (let day = 1; day <= 120; day++) {
      for (const { id } of dealPrompts(day)) {
        const before = lastSeen.get(id);
        if (before !== undefined) expect(day - before).toBeGreaterThanOrEqual(5);
        lastSeen.set(id, day);
      }
    }
  });

  it("mixes at least three categories every day", () => {
    for (let day = 1; day <= 60; day++) {
      expect(new Set(promptsForDay(day).map((item) => item.category)).size).toBeGreaterThanOrEqual(3);
    }
  });

  it("keeps today's questions out of Endless", () => {
    for (let day = 1; day <= 30; day++) {
      const pool = new Set(endlessPool(day).map((item) => item.id));
      for (const item of promptsForDay(day)) expect(pool.has(item.id)).toBe(false);
      expect(pool.size).toBeGreaterThanOrEqual(14);
    }
  });
});

describe("daily", () => {
  it("scores 700 for seven gems", async () => {
    const results = await play("daily", (prompt) => prompt.gems[0].name);
    expect(results).toHaveLength(7);
    expect(results[6].state).toMatchObject({ score: 700, over: true });
    expect(results[6].standing).toMatchObject({ source: "estimate" });
    expect(results[0].result.fact).toBeTruthy();
    expect(results[0].result.revealedGem.name).not.toBe(results[0].result.typed);
  });

  it("gives witty answers 15 and a comeback", async () => {
    const [first] = await play("daily", (prompt) => prompt.traps[0].name);
    expect(first.result.points).toBe(15);
    expect(first.result.quip).toBeTruthy();
  });

  it("never sends answers with a question", async () => {
    const { token } = startSession("daily", NOW);
    const { round, prompt } = await open(token);
    expect(Object.keys(round).sort()).toEqual(["category", "index", "promptId", "question", "readMs", "remainingMs"]);
    expect(JSON.stringify(round)).not.toContain(prompt.gems[0].fact);
  });
});

describe("past days", () => {
  const LATER = NOW + 3 * 86_400_000;
  const today = dayNumber(LATER);

  it("deals an earlier Descent the same questions it had on its day", async () => {
    const { token, state } = startSession("daily", LATER, today - 2);
    expect(state.day).toBe(today - 2);
    const { round } = await nextRound(token, LATER);
    expect(round.promptId).toBe(promptsForDay(today - 2)[0].id);
  });

  it("keeps tomorrow shut", () => {
    for (const day of [today + 1, 0, 1.5, "1", null]) expect(() => startSession("daily", LATER, day)).toThrow("isn’t open");
  });

  it("starts today's without being asked, and never moves Endless", () => {
    expect(startSession("daily", LATER).state.day).toBe(today);
    expect(startSession("endless", LATER, 1).state.day).toBe(today);
  });
});

describe("clock and cheating", () => {
  it("rejects an answer after the clock and its grace", async () => {
    const { token } = startSession("daily", NOW);
    const round = await open(token);
    const late = await gradeRound({ token: round.token, answer: round.prompt.gems[0].name }, NOW + READ_MS + ROUND_MS + 5_000);
    expect(late).toMatchObject({ status: "done", result: { points: 0 } });
  });

  it("gives reading time before the clock starts", async () => {
    const { token } = startSession("daily", NOW);
    const { round } = await nextRound(token, NOW);
    expect(round).toMatchObject({ readMs: READ_MS, remainingMs: READ_MS + ROUND_MS });
  });

  it("does not restart the clock when the page reloads", async () => {
    const { token } = startSession("daily", NOW);
    const round = await open(token);
    const again = await nextRound(round.token, NOW + 10_000);
    expect(again.round.remainingMs).toBe(READ_MS + ROUND_MS - 10_000);
    const reopened = await nextRound(token, NOW + 10_000);
    expect(reopened.round.remainingMs).toBe(READ_MS + ROUND_MS - 10_000);
  });

  it("grades a round only once", async () => {
    const { token } = startSession("daily", NOW);
    const round = await open(token);
    const first = await gradeRound({ token: round.token, answer: "zzzzqqqq" }, NOW);
    // The same request again, after a dropped connection, gets the same reply.
    expect(await gradeRound({ token: round.token, answer: "zzzzqqqq" }, NOW)).toEqual(first);
    await expect(gradeRound({ token: round.token, answer: round.prompt.gems[0].name }, NOW)).rejects.toThrow(
      /already answered/,
    );
  });

  it("refuses edited or made-up tokens", async () => {
    const { token } = startSession("daily", NOW);
    const flipped = token.slice(0, -2) + (token.endsWith("AA") ? "BB" : "AA");
    for (const bad of [flipped, "", "abc", null, 7, {}]) await expect(nextRound(bad)).rejects.toThrow(/expired/);
    expect(Buffer.from(token, "base64url").toString("latin1")).not.toContain("daily");
  });
});

describe("retry and suggestions", () => {
  it("lets an unknown answer be retried only when allowed and in time", async () => {
    const { token } = startSession("daily", NOW);
    const round = await open(token);
    const ask = (allowRetry: boolean, at: number) =>
      gradeRound({ token: round.token, answer: "zzzzqqqq", allowRetry }, at);
    expect((await ask(true, NOW + 5_000)).status).toBe("retry");
    expect((await ask(true, NOW + READ_MS + ROUND_MS)).status).toBe("done");
  });

  it("asks once, adds time once, and respects yes and no", async () => {
    for (const confirm of [true, false]) {
      const session = unseal(startSession("daily", NOW).token)!;
      const day = Array.from({ length: CYCLE_DAYS }, (_, i) => i + 1).find((d) =>
        promptsForDay(d).some((item) => item.id === "pak-cities"),
      )!;
      const played = promptsForDay(day).findIndex((item) => item.id === "pak-cities");
      const round = await nextRound(seal({ ...session, day, played }), NOW);
      const asked = await gradeRound({ token: round.token, answer: "Peshwar" }, NOW + 20_000);
      if (asked.status !== "suggest") throw new Error("expected a suggestion");
      expect(asked).toMatchObject({ suggestion: "Peshawar", remainingMs: READ_MS + 13_000 });
      const graded = await gradeRound({ token: asked.token, answer: "Peshwar", confirm }, NOW + 27_000);
      expect(graded).toMatchObject({
        status: "done",
        result: confirm ? { points: 10, countedAs: "Peshawar" } : { points: 0, countedAs: null },
      });
    }
  });
});

describe("endless", () => {
  it("ends after three misses", async () => {
    const results = await play("endless", () => null);
    expect(results.map((item) => item.state.lives)).toEqual([2, 1, 0]);
  });

  it("restores a life at 250 points, up to three", async () => {
    const results = await play("endless", (prompt, index) => (index === 0 || index > 7 ? null : prompt.gems[0].name));
    expect(results[0].state.lives).toBe(2);
    expect(results[3]).toMatchObject({ lifeRestored: true, state: { lives: 3, meter: 50 } });
    expect(results[7].state).toMatchObject({ lives: 3, meter: 250 });
  });
});

describe("standing", () => {
  it("climbs with the score", () => {
    const curve = [1, 2, 4, 8, 8, 4, 2, 1, 0, 0, 0, 0, 0, 0];
    expect(percentileOf(curve, 0)).toBe(1);
    expect(percentileOf(curve, 200)).toBeGreaterThan(percentileOf(curve, 150));
    expect(percentileOf(curve, 700)).toBe(99);
  });

  it("ranks from Mehmaan to One in a Pakrillion", () => {
    expect(rankFor(70, 7).points).toBe(10);
    expect(rankFor(700, 7).points).toBe(100);
  });
});

describe("AI judge", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.resetModules();
  });

  async function withGemini(reply: unknown, ok = true) {
    vi.stubEnv("GEMINI_API_KEY", "test-key");
    const fetcher = vi.fn(async (_url: string, _init: { body: string }) => ({
      ok,
      status: ok ? 200 : 500,
      json: async () => ({ candidates: [{ content: { parts: [{ text: JSON.stringify(reply) }] } }] }),
    }));
    vi.stubGlobal("fetch", fetcher);
    vi.resetModules();
    const { judge } = await import("@/lib/server/judge");
    const { getPrompt } = await import("@/data/prompts");
    return { fetcher, ask: (answer: string) => judge(getPrompt("sabzi")!, answer) };
  }

  it("scores by familiarity and remembers its ruling", async () => {
    const { ask, fetcher } = await withGemini({ valid: true, same_as: "", familiarity: "uncommon" });
    expect(await ask("Romanesco")).toMatchObject({ name: "Romanesco", points: 60 });
    await ask("romanesco!");
    expect(fetcher).toHaveBeenCalledTimes(1);
    expect(JSON.parse(fetcher.mock.calls[0][1].body).contents[0].parts[0].text).toContain("Romanesco");
  });

  it("maps to a listed answer, but never to a gem", async () => {
    const listed = await withGemini({ valid: true, same_as: "Potato", familiarity: "obscure" });
    expect(await listed.ask("Spud")).toMatchObject({ name: "Potato", points: 10 });
    const gem = await withGemini({ valid: true, same_as: "Bhee", familiarity: "obscure" });
    expect(await gem.ask("water root")).toMatchObject({ points: 85 });
  });

  it("gives a good joke something, and never the points of an answer", async () => {
    const { ask } = await withGemini({ valid: false, same_as: "", familiarity: "common", witty: true });
    expect(await ask("Aloo ka bhai")).toMatchObject({ points: 15, kind: "trap", quip: expect.any(String) });
  });

  it("treats rejections, outages and odd replies as not found", async () => {
    expect(await (await withGemini({ valid: false, same_as: "", familiarity: "common" })).ask("Chair")).toBeNull();
    expect(await (await withGemini({}, false)).ask("Chair")).toBeNull();
    expect(await (await withGemini({ valid: "yes" })).ask("Chair")).toBeNull();
  });
});
