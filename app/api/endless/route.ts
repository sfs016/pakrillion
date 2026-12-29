import { startSession } from "@/lib/server/game";
import { handle } from "@/lib/server/http";

export const POST = handle(() => startSession("endless"));
