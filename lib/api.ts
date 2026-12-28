import type { GradeResponse, Mode, NextResponse, SessionResponse } from "./types";

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
  }
}

async function post<T>(path: string, body: object = {}): Promise<T> {
  for (let attempt = 0; ; attempt++) {
    try {
      const response = await fetch(`/api/${path}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(12_000),
      });
      const data = await response.json();
      if (!response.ok) throw new ApiError(data.error ?? "Something went wrong.", response.status);
      return data as T;
    } catch (error) {
      const final = error instanceof ApiError && error.status < 500;
      if (final || attempt >= 2) {
        throw error instanceof ApiError ? error : new ApiError("No signal up here. Check your connection.", 0);
      }
      await new Promise((resolve) => setTimeout(resolve, 400 * (attempt + 1)));
    }
  }
}

export const api = {
  start: (mode: Mode) => post<SessionResponse>(mode),
  next: (token: string) => post<NextResponse>("next", { token }),
  grade: (body: { token: string; answer: string | null; confirm?: boolean; allowRetry?: boolean }) =>
    post<GradeResponse>("grade", body),
  report: (promptId: string, answer: string) => post<{ ok: true }>("report", { promptId, answer }),
};
