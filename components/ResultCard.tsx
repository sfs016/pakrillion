"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { TIERS, tierFor } from "@/lib/tiers";
import type { RoundResult } from "@/lib/types";
import { Crowd } from "./Crowd";
import { showOpened } from "@/lib/reveal";
import { FlagAnswer } from "./FlagAnswer";
import { TierIcon } from "./PixelIcon";

interface Props {
  result: RoundResult;
  lifeRestored: boolean;
  last: boolean;
  token: string;
  onNext: () => void;
}

export function ResultCard({ result, lifeRestored, last, token, onNext }: Props) {
  const tier = tierFor(result.points);
  const next = useRef<HTMLButtonElement>(null);
  const [ready, setReady] = useState(false);

  // A short pause, so the Enter that sent the answer can't skip the result.
  useEffect(() => {
    const timer = setTimeout(() => setReady(true), 500);
    return () => clearTimeout(timer);
  }, []);
  useEffect(() => {
    if (ready) next.current?.focus({ preventScroll: true });
  }, [ready]);

  return (
    <>
      <section className={`card result tier-${result.points}`} style={{ "--tier": tier.color } as React.CSSProperties} aria-live="polite">
        <div className="stamp">
          <TierIcon points={result.points} size={64} />
          <div>
            <h2>{tier.name}</h2>
            {result.points === 100 && <p className="motto">{tier.meaning}</p>}
            <p className="gain">{result.points ? `+${result.points} points` : "No points"}</p>
          </div>
        </div>
        <TierTrack points={result.points} />
        <p className="said">
          {result.typed ? (
            <>
              <q>{result.countedAs ?? result.typed}</q>
              <span>{result.quip ?? result.fact ?? (result.points ? `${tier.blurb}.` : "Not on our list.")}</span>
            </>
          ) : (
            "Time ran out."
          )}
          {lifeRestored && <strong className="life"> You won a life back!</strong>}
        </p>
        <Crowd result={result} />
        <FlagAnswer token={token} result={result} />
        <p className="gem">
          <TierIcon points={100} size={24} />
          <span>
            <strong>{result.revealedGem.name}</strong> {result.points === 100 ? "was the other 100. " : "was worth 100. "}
            {result.revealedGem.fact}
          </span>
        </p>
        <Examples result={result} />
      </section>
      <div className="next dock">
        <button ref={next} type="button" className="button gold wide" disabled={!ready} onClick={onNext}>
          {last ? "See your results" : "Next question"}
        </button>
      </div>
    </>
  );
}

/** All six tiers in order, with this one lit, so what beats what is plain. */
function TierTrack({ points }: { points: number }) {
  return (
    <ol className="track" aria-hidden="true">
      {TIERS.map((tier) => (
        <li key={tier.points} className={tier.points === points ? "here" : undefined} style={{ "--tier": tier.color } as React.CSSProperties}>
          <TierIcon points={tier.points} size={22} />
          <b>{tier.points}</b>
        </li>
      ))}
    </ol>
  );
}

/** A few answers from each tier. `open` drops the toggle, for use inside another one. */
export function Examples({ result, open = false }: { result: RoundResult; open?: boolean }) {
  const list = (
    <ul>
      {result.examples.map((band) => (
        <li key={band.points}>
          <TierIcon points={band.points} size={20} />
          <b>{band.points}</b>
          <span>{band.names.join(", ")}</span>
        </li>
      ))}
    </ul>
  );
  if (open) return <div className="examples">{list}</div>;
  return (
    <details className="examples" onToggle={showOpened}>
      <summary>
        What else counted <ChevronDown size={16} aria-hidden="true" />
      </summary>
      {list}
    </details>
  );
}
