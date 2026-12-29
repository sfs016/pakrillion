import { nextRound } from "@/lib/server/game";
import { handle } from "@/lib/server/http";

/** Reveals the next question and starts the server's clock. */
export const POST = handle((body) => nextRound(body.token));
