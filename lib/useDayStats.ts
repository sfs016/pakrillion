import { useEffect, useState } from "react";
import { api } from "./api";
import type { DayStats } from "./types";

const REFRESH_MS = 60_000;

/** Live numbers for a finished Descent. Null until they load, or when there are none. */
export function useDayStats(token: string | null): DayStats | null {
  const [stats, setStats] = useState<DayStats | null>(null);
  useEffect(() => {
    setStats(null);
    if (!token) return;
    let current = true;
    const load = () => {
      if (document.hidden) return;
      api.stats(token).then(
        (next) => current && setStats(next),
        () => {}, // The page is complete without them.
      );
    };
    load();
    const timer = setInterval(load, REFRESH_MS);
    return () => {
      current = false;
      clearInterval(timer);
    };
  }, [token]);
  return stats;
}
