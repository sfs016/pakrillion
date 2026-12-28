import { startSession } from "@/lib/server/game";
import { handle } from "@/lib/server/http";

/** Opens today's Descent. Questions come one at a time from /api/next. */
export const POST = handle(() => startSession("daily"));
