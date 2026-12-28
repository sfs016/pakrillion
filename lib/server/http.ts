import "server-only";
import { GameError } from "./game";
import { allowRequest } from "./store";

export function visitor(request: Request): string {
  return request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
}

/** Shared wrapper: brake, small JSON bodies only, plain error messages. */
export function handle(work: (body: Record<string, unknown>, request: Request) => Promise<unknown> | unknown) {
  return async (request: Request): Promise<Response> => {
    const headers = { "Cache-Control": "no-store" };
    if (!allowRequest(visitor(request))) {
      return Response.json({ error: "Slow down a little, pilot." }, { status: 429, headers });
    }
    try {
      const text = await request.text();
      if (text.length > 8_000) throw new GameError("That message is too long.", 413);
      let body: unknown = {};
      try {
        body = text ? JSON.parse(text) : {};
      } catch {
        throw new GameError("That message wasn't readable.", 400);
      }
      if (typeof body !== "object" || body === null) throw new GameError("That message wasn't readable.", 400);
      return Response.json(await work(body as Record<string, unknown>, request), { headers });
    } catch (error) {
      if (error instanceof GameError) {
        return Response.json({ error: error.message }, { status: error.status, headers });
      }
      console.error(error);
      return Response.json({ error: "Turbulence on our side. Try again." }, { status: 500, headers });
    }
  };
}
