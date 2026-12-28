"use client";

import { useEffect, useRef, useState } from "react";
import { metres } from "@/lib/share";
import { tierFor } from "@/lib/tiers";
import type { RoundResult } from "@/lib/types";
import { TierIcon } from "./PixelIcon";

interface Props {
  result: RoundResult;
  lifeRestored: boolean;
  last: boolean;
  onReport: () => void;
  onNext: () => void;
}

export function ResultCard({ result, lifeRestored, last, onReport, onNext }: Props) {
  const tier = tierFor(result.points);
  const next = useRef<HTMLButtonElement>(null);
  const [ready, setReady] = useState(false);
  const [reported, setReported] = useState(false);

  // A short pause, so the Enter that sent the answer can't skip the result.
  useEffect(() => {
    const timer = setTimeout(() => setReady(true), 500);
    return () => clearTimeout(timer);
  }, []);
  useEffect(() => {
    if (ready) next.current?.focus({ preventScroll: true });
  }, [ready]);

  return (
    <section className={`card result tier-${result.points}`} style={{ "--tier": tier.color } as React.CSSProperties} aria-live="polite">
      <div className="stamp">
        <TierIcon points={result.points} size={64} />
        <div>
          <h2>{tier.name}</h2>
          <p className="gain">{result.points ? `+${metres(result.points)} m` : "No distance"}</p>
        </div>
      </div>
      <p className="said">
        {result.typed ? (
          <>
            <q>{result.countedAs ?? result.typed}</q>{" "}
            {result.quip ?? result.fact ?? (result.points ? `${tier.blurb}.` : "isn’t on our list.")}
          </>
        ) : (
          "Time ran out."
        )}
        {result.rarityPercent !== null && ` ${result.rarityPercent}% of players said this.`}
        {lifeRestored && <strong className="life"> You won a life back!</strong>}
      </p>
      {result.points === 0 && result.typed && (
        <button
          type="button"
          className="link"
          disabled={reported}
          onClick={() => {
            setReported(true);
            onReport();
          }}
        >
          {reported ? "Sent for review" : "That should count"}
        </button>
      )}
      <p className="gem">
        <TierIcon points={100} size={24} />
        <span>
          <strong>{result.revealedGem.name}</strong> {result.points === 100 ? "was the other one. " : "was worth 100. "}
          {result.revealedGem.fact}
        </span>
      </p>
      <Examples result={result} />
      <button ref={next} type="button" className="button gold wide" disabled={!ready} onClick={onNext}>
        {last ? "See flight log" : "Next question"}
      </button>
    </section>
  );
}

export function Examples({ result }: { result: RoundResult }) {
  return (
    <details className="examples">
      <summary>What else counted</summary>
      <ul>
        {result.examples.map((band) => (
          <li key={band.points}>
            <TierIcon points={band.points} size={20} />
            <b>{band.points}</b>
            <span>{band.names.join(", ")}</span>
          </li>
        ))}
      </ul>
    </details>
  );
}
