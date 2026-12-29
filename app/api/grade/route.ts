import { gradeRound } from "@/lib/server/game";
import { handle, visitor } from "@/lib/server/http";
import { allowRequest } from "@/lib/server/store";

export const maxDuration = 15;

export const POST = handle((body, request) =>
  gradeRound({
    token: body.token,
    answer: typeof body.answer === "string" ? body.answer : null,
    confirm: typeof body.confirm === "boolean" ? body.confirm : undefined,
    allowRetry: body.allowRetry === true,
    mayJudge: allowRequest(`judge:${visitor(request)}`, 15),
  }),
);
