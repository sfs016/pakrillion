import { metres } from "@/lib/share";
import type { Standing } from "@/lib/types";

/** Where this score sits among players: 14 bands of 500 m, yours in gold. */
export function Curve({ standing, score }: { standing: Standing; score: number }) {
  const peak = Math.max(...standing.curve, 1);
  const total = standing.curve.reduce((sum, count) => sum + count, 0) || 1;
  const mine = Math.min(13, Math.floor(score / 50));
  const estimated = standing.source === "estimate";
  return (
    <figure className="curve">
      <figcaption>
        <strong>
          {estimated ? "Further than about" : "Further than"} {standing.percentile}% of players
        </strong>
        <small>
          {estimated
            ? "This is our estimate, not real scores. Those take over when enough people play."
            : `From ${standing.players.toLocaleString("en-GB")} flights so far today.`}
        </small>
      </figcaption>
      <svg viewBox="0 0 280 96" role="img" aria-label={`Your ${metres(score)} metres beats ${standing.percentile}% of players`}>
        {standing.curve.map((count, band) => {
          const height = Math.max(2, Math.round((count / peak) * 70));
          return (
            <g key={band}>
              <rect x={band * 20} y={0} width={20} height={78} fill="transparent">
                <title>{`${metres(band * 50)} to ${metres(band * 50 + 50)} m: ${Math.round((count / total) * 100)}% of players`}</title>
              </rect>
              <rect x={band * 20 + 1} y={78 - height} width={18} height={height} className={band === mine ? "mine" : undefined} pointerEvents="none" />
            </g>
          );
        })}
        <text x={mine * 20 + 10} y={Math.max(8, 72 - Math.round((standing.curve[mine] / peak) * 70))} textAnchor="middle" className="you">
          You
        </text>
        <text x="0" y="92">0 m</text>
        <text x="140" y="92" textAnchor="middle">3,500 m</text>
        <text x="280" y="92" textAnchor="end">7,000 m</text>
      </svg>
    </figure>
  );
}
