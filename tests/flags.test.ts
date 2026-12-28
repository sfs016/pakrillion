import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fakeRedis } from "./fake-redis";

const NOW = Date.now();

async function load() {
  const game = await import("@/lib/server/game");
  const flags = await import("@/lib/server/flags");
  const stats = await import("@/lib/server/stats");
  const token = await import("@/lib/server/token");
  return { ...game, ...flags, ...stats, ...token };
}
let app: Awaited<ReturnType<typeof load>>;

beforeEach(async () => {
  vi.stubEnv("KV_REST_API_URL", "https://redis.test");
  vi.stubEnv("KV_REST_API_TOKEN", "test");
  vi.stubGlobal("fetch", vi.fn(fakeRedis()));
  vi.resetModules();
  app = await load();
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.resetModules();
});

type Pick = (prompt: ReturnType<typeof app.currentPrompt>) => string | null;

/** Plays `rounds` rounds of a new Daily; the last reply holds the token. */
async function fly(pick: Pick, rounds = 1) {
  let { token } = app.startSession("daily", NOW);
  const results = [];
  for (let i = 0; i < rounds; i++) {
    const round = await app.nextRound(token, NOW);
    const prompt = app.currentPrompt(app.unseal(round.token)!);
    const reply = await app.gradeRound({ token: round.token, answer: pick(prompt) }, NOW + 5_000);
    if (reply.status !== "done") throw new Error(reply.status);
    results.push(reply.result);
    token = reply.token;
  }
  return { token, results, promptId: results[0].promptId };
}

const UNKNOWN = "Zxqv Wkjh";

describe("flags", () => {
  it("goes from flag to review to counting, and back", async () => {
    const first = await fly(() => UNKNOWN);
    expect(first.results[0].points).toBe(0);
    const flag = { token: first.token, promptId: first.promptId, answer: UNKNOWN };
    await app.flagAnswer({ ...flag, note: "It is real" });
    await app.flagAnswer(flag); // The same flight has one vote.
    const second = await fly(() => UNKNOWN.toLowerCase());
    await app.flagAnswer({ ...flag, token: second.token, answer: UNKNOWN.toUpperCase() });

    const queue = await app.reviewQueue();
    expect(queue.items).toEqual([
      { promptId: first.promptId, text: UNKNOWN, note: "It is real", flags: 2, misses: 2, closeTo: null },
    ]);

    const decision = { promptId: first.promptId, text: UNKNOWN };
    await app.decide({ ...decision, action: "add", name: "Zebra Example", points: 60 });
    expect((await fly(() => UNKNOWN)).results[0]).toMatchObject({ points: 60 });
    expect((await fly(() => "zebra example")).results[0]).toMatchObject({ points: 60 });
    const after = await app.reviewQueue();
    expect(after.items).toEqual([]);
    expect(after.added).toHaveLength(1);
    expect(await app.flagAnswer(flag)).toEqual({ accepted: "Zebra Example" });

    await app.decide({ ...decision, action: "remove" });
    expect((await fly(() => UNKNOWN)).results[0].points).toBe(0);
  });

  it("adds another spelling of an existing answer", async () => {
    const { promptId } = await fly(() => null);
    const { getPrompt } = await import("@/data/prompts");
    const known = getPrompt(promptId)!.answers[0];
    await app.decide({ action: "add", promptId, text: UNKNOWN, name: known.name, points: null });
    expect((await fly(() => UNKNOWN)).results[0].points).toBe(known.points);
  });

  it("keeps a dismissed answer out of the queue", async () => {
    const { token, promptId } = await fly(() => UNKNOWN);
    await app.flagAnswer({ token, promptId, answer: UNKNOWN });
    await app.decide({ action: "dismiss", promptId, text: UNKNOWN });
    const again = await fly(() => UNKNOWN);
    await app.flagAnswer({ token: again.token, promptId, answer: UNKNOWN });
    expect((await app.reviewQueue()).items).toEqual([]);
  });

  it("refuses flags for questions the flight hasn't played, and clashing additions", async () => {
    const { promptId } = await fly(() => null);
    const { token } = app.startSession("daily", NOW);
    await expect(app.flagAnswer({ token, promptId, answer: UNKNOWN })).rejects.toThrow(/Nothing to send/);
    await expect(app.flagAnswer({ token: "x", promptId, answer: UNKNOWN })).rejects.toThrow(/expired/);
    const { getPrompt } = await import("@/data/prompts");
    const { name } = getPrompt(promptId)!.answers[0];
    await expect(app.decide({ action: "add", promptId, text: UNKNOWN, name, points: 60 })).rejects.toThrow(/already an answer/);
    await expect(app.decide({ action: "add", promptId, text: UNKNOWN, name: "Ok", points: 100 })).rejects.toThrow(/tier/);
  });
});

describe("previews", () => {
  it("keep their plays away from the live numbers", async () => {
    vi.stubEnv("VERCEL_ENV", "preview");
    vi.resetModules();
    app = await load();
    await fly(() => UNKNOWN);
    const sent = vi.mocked(fetch).mock.calls.flatMap(([, init]) => JSON.parse(String(init!.body)) as string[][]);
    expect(sent.length).toBeGreaterThan(0);
    expect(sent.filter(([, key]) => !key.startsWith("preview:"))).toEqual([]);
  });
});

describe("stats", () => {
  it("shows how everyone did, only after finishing", async () => {
    const common = await fly((prompt) => prompt.answers[0].name, 7);
    await fly((prompt) => prompt.answers[0].name, 7);
    const third = await fly(() => UNKNOWN, 7);
    expect(common.results[0].crowd).toEqual({ same: 1, players: 1 });

    const stats = (await app.dayStats(third.token, NOW))!;
    expect(stats).toMatchObject({ players: 3, average: Math.round(140 / 3) });
    expect(stats.questions).toHaveLength(7);
    expect(stats.questions[0]).toMatchObject({ players: 3, missPercent: 33 });
    expect(stats.questions[0].top).toHaveLength(1);
    expect(stats.questions[0].top[0].percent).toBe(67);
    // What a player typed is never shown to others.
    expect(JSON.stringify(stats)).not.toContain(UNKNOWN);

    const early = await fly(() => null);
    await expect(app.dayStats(early.token, NOW)).rejects.toThrow(/Finish/);
  });
});

describe("review password", () => {
  async function ask(key: string, address: string) {
    const { POST } = await import("@/app/api/review/route");
    const headers = { "x-review-key": key, "x-forwarded-for": address };
    return POST(new Request("https://game.test/api/review", { method: "POST", headers, body: '{"action":"list"}' }));
  }

  it("needs the right password, and stops guessing", async () => {
    expect((await ask("", "1")).status).toBe(503);
    vi.stubEnv("REVIEW_KEY", "karahi & chai ہاں");
    expect((await ask(encodeURIComponent("karahi & chai ہاں"), "1")).status).toBe(200);
    expect((await ask("%", "2")).status).toBe(401);
    for (let i = 0; i < 7; i++) await ask("wrong", "2");
    expect((await ask(encodeURIComponent("karahi & chai ہاں"), "2")).status).toBe(429);
  });
});
