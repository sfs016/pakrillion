import { ROUNDS_PER_DAY } from "@/lib/config";
import { tierFor } from "@/lib/tiers";
import type { RoundResult } from "@/lib/types";

/** A Daily at a glance: one box per answer, filled by what it scored. */
export function Pips({ results, now = -1 }: { results: RoundResult[]; now?: number }) {
  return (
    <ol className="pips" aria-hidden="true">
      {Array.from({ length: ROUNDS_PER_DAY }, (_, index) => {
        const points = results[index]?.points;
        return (
          <li key={index} className={points === 0 ? "miss" : index === now ? "now" : undefined}>
            {points ? <i style={{ width: `${points}%`, background: tierFor(points).color }} /> : null}
          </li>
        );
      })}
    </ol>
  );
}
