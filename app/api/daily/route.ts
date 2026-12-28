import { startSession } from "@/lib/server/game";
import { handle } from "@/lib/server/http";

/** Opens today's Descent, or an earlier `day`. Questions come one at a time from /api/next. */
export const POST = handle((body) => startSession("daily", Date.now(), body.day));
