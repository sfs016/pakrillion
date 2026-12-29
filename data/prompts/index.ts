import "server-only";
import type { Prompt } from "@/lib/types";
import approved from "@/data/approved.json";
import retiredFile from "@/data/retired.json";
import { culture } from "./culture";
import { fromDraft, type Draft } from "./draft";
import { food } from "./food";
import { fun } from "./fun";
import { place } from "./place";
import { sport } from "./sport";
import { world } from "./world";

/**
 * The whole question bank. Server-only: importing this from a client component
 * fails the build, so answers can never ship to the browser.
 */
export const handWritten: Prompt[] = [...food, ...place, ...sport, ...culture, ...fun, ...world];
export const approvedDrafts = approved as Draft[];
export const prompts: Prompt[] = [...handWritten, ...approvedDrafts.map(fromDraft)];

/**
 * Questions that get no new dates. They stay in the bank, and in the dealt days,
 * because days already played must keep them.
 */
export const retired: ReadonlySet<string> = new Set(retiredFile);

const byId = new Map(prompts.map((item) => [item.id, item]));

export function getPrompt(id: string): Prompt | undefined {
  return byId.get(id);
}

export const dailyPrompts = prompts.filter((item) => item.pool === "daily");
export const endlessPrompts = prompts.filter((item) => item.pool === "endless");
