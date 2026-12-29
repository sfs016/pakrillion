import { beforeEach, describe, expect, it, vi } from "vitest";
import { saves, type Flight } from "@/lib/saves";

const flight = (day: number, score = 300) => ({ token: "t", state: { mode: "daily", day, score, over: true }, results: [], standing: null, round: null }) as unknown as Flight;

describe("saved flights", () => {
  let store: Record<string, string>;
  let room = Infinity;

  beforeEach(() => {
    store = {};
    room = Infinity;
    // Object.keys(localStorage) lists the saved keys, so the methods must not be enumerable.
    const storage = new Proxy(store, {
      get: (target, key: string) =>
        ({
          getItem: (name: string) => target[name] ?? null,
          setItem: (name: string, value: string) => {
            if (!(name in target) && Object.keys(target).length >= room) throw new Error("full");
            target[name] = value;
          },
          removeItem: (name: string) => delete target[name],
        })[key as "getItem"],
    });
    vi.stubGlobal("localStorage", storage);
  });

  it("keeps every day, not just the latest", () => {
    saves.saveDaily(flight(1, 100));
    saves.saveDaily(flight(2, 200));
    expect(saves.daily(1)?.state.score).toBe(100);
    expect(saves.daily(2)?.state.score).toBe(200);
    expect(saves.daily(3)).toBeNull();
  });

  it("rescues the flight from the old single slot", () => {
    store["pakrillion:daily"] = JSON.stringify(flight(1, 385));
    expect(saves.daily(2)).toBeNull();
    expect(saves.daily(1)?.state.score).toBe(385);
  });

  it("lets go of the oldest flights when storage is full", () => {
    for (let day = 1; day <= 12; day++) saves.saveDaily(flight(day));
    room = 12;
    saves.saveDaily(flight(13));
    expect(saves.daily(13)).not.toBeNull();
    expect(saves.daily(1)).toBeNull();
    expect(saves.daily(12)).not.toBeNull();
  });
});
