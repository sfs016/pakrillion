import { tierFor } from "@/lib/tiers";
import type { RoundResult } from "@/lib/types";
import { TierIcon } from "./PixelIcon";

/** One cord per answer. The rarer it was, the further down it hangs. */
export function Drops({ results }: { results: RoundResult[] }) {
  return (
    <figure className="drops">
      <figcaption>
        <h2>Your drops</h2>
        <span>Deeper is rarer</span>
      </figcaption>
      <ol>
        {results.map((result, index) => {
          const tier = tierFor(result.points);
          return (
            <li key={result.index} style={{ "--tier": tier.color, "--drop": result.points / 100, "--i": index } as React.CSSProperties}>
              <i />
              <TierIcon points={result.points} size={26} />
              <span className="unseen">{`Round ${result.index + 1}: ${tier.name}, ${result.points} points`}</span>
            </li>
          );
        })}
      </ol>
    </figure>
  );
}
