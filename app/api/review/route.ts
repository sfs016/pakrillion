import { createHash, timingSafeEqual } from "node:crypto";
import { decide, reviewQueue } from "@/lib/server/flags";
import { GameError } from "@/lib/server/game";
import { handle, visitor } from "@/lib/server/http";
import { allowRequest, isBlocked } from "@/lib/server/store";

const MIN_KEY_LENGTH = 12;
const MAX_WRONG_TRIES = 8;
const digest = (text: string) => createHash("sha256").update(text).digest();

function checkKey(request: Request): void {
  const expected = process.env.REVIEW_KEY ?? "";
  if (expected.length < MIN_KEY_LENGTH) {
    throw new GameError(`Set REVIEW_KEY to a password of ${MIN_KEY_LENGTH} characters or more, then redeploy.`, 503);
  }
  const who = `review:${visitor(request)}`;
  if (isBlocked(who)) throw new GameError("Too many tries. Wait a minute.", 429);
  // The header is encoded because header values can't carry every character a password can.
  let given = "";
  try {
    given = decodeURIComponent(request.headers.get("x-review-key") ?? "");
  } catch {
    // Not something our page sends; treat it as a wrong password.
  }
  if (timingSafeEqual(digest(given), digest(expected))) return;
  allowRequest(who, MAX_WRONG_TRIES);
  throw new GameError("That password isn't right.", 401);
}

/** The private review page: `list`, or a decision on one answer. */
export const POST = handle((body, request) => {
  checkKey(request);
  return body.action === "list" ? reviewQueue() : decide(body);
});
