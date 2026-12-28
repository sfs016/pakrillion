import { getPrompt } from "@/data/prompts";
import { MAX_ANSWER_LENGTH } from "@/lib/config";
import { GameError } from "@/lib/server/game";
import { handle } from "@/lib/server/http";
import { recordReport } from "@/lib/server/store";

/** "That should count": saves a rejected answer for a human to review. */
export const POST = handle(async (body) => {
  const { promptId, answer } = body;
  if (typeof promptId !== "string" || typeof answer !== "string" || !getPrompt(promptId) || !answer.trim()) {
    throw new GameError("Nothing to report.", 400);
  }
  await recordReport(promptId, answer.trim().slice(0, MAX_ANSWER_LENGTH));
  return { ok: true };
});
