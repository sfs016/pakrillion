import { handle } from "@/lib/server/http";
import { dayStats } from "@/lib/server/stats";

/** How everyone did on a Descent the caller has finished. */
export const POST = handle(async (body) => ({ stats: await dayStats(body.token) }));
