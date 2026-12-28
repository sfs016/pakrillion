import { RANKS, rankIndex } from "@/lib/tiers";
import { TierIcon } from "./PixelIcon";
import { MAX_SCORE } from "@/lib/share";

/** Every rank with the score it takes, best at the top, and how far the next one is. */
export function RankLadder({ score, rounds, daily }: { score: number; rounds: number; daily: boolean }) {
  const mine = rankIndex(score, rounds);
  const next = RANKS[mine + 1];
  return (
    <section>
      <h2>The ranks</h2>
      <ol className="ranks" reversed>
        {RANKS.map(({ tier, from }, index) => (
          <li key={tier.name} className={index === mine ? "here" : index < mine ? "done" : undefined} style={{ "--tier": tier.color } as React.CSSProperties}>
            <TierIcon points={tier.points} size={28} />
            <strong>
              {tier.name} <small>{tier.meaning}</small>
            </strong>
            {index === mine && <em>You</em>}
            <span>{`${from} to ${RANKS[index + 1] ? RANKS[index + 1].from - 1 : MAX_SCORE}`}</span>
          </li>
        )).reverse()}
      </ol>
      <p className="hint">
        {daily
          ? next
            ? `${next.from - score} more points for ${next.tier.name}.`
            : "There is nothing above this."
          : "Endless ranks go by your average over seven rounds."}
      </p>
    </section>
  );
}
