import { flagAnswer } from "@/lib/server/flags";
import { handle } from "@/lib/server/http";

/** "That should count" and suggested answers: saved for review. */
export const POST = handle((body) => flagAnswer(body));
