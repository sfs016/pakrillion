"use client";

import { Check, Copy, House, Infinity as InfinityIcon, MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { MAX_DEPTH } from "@/lib/config";
import { dayLabel, msUntilNextDay } from "@/lib/day";
import type { Flight, PlayerRecord } from "@/lib/saves";
import { metres, shareDaily, shareEndless } from "@/lib/share";
import { rankFor, tierFor } from "@/lib/tiers";
import { useDayStats } from "@/lib/useDayStats";
import { landmarkAt, type ZoneId } from "@/lib/zones";
import { Crowd } from "./Crowd";
import { Curve } from "./Curve";
import { FlagAnswer } from "./FlagAnswer";
import { TierIcon } from "./PixelIcon";
import { Examples } from "./ResultCard";

interface Props {
  flight: Flight;
  zone: ZoneId;
  record: PlayerRecord;
  onHome: () => void;
  onEndless: () => void;
}

export function Countdown() {
  const [left, setLeft] = useState(() => msUntilNextDay());
  useEffect(() => {
    const timer = setInterval(() => setLeft(msUntilNextDay()), 1_000);
    return () => clearInterval(timer);
  }, []);
  const total = Math.floor(left / 1000);
  const parts = [Math.floor(total / 3600), Math.floor(total / 60) % 60, total % 60];
  return <time suppressHydrationWarning>{parts.map((part) => String(part).padStart(2, "0")).join(":")}</time>;
}

export function FlightLog({ flight, zone, record, onHome, onEndless }: Props) {
  const { state, results, standing } = flight;
  const daily = state.mode === "daily";
  const rank = rankFor(state.score, state.played);
  const [copied, setCopied] = useState<"no" | "yes" | "failed">("no");
  const stats = useDayStats(daily && state.over ? flight.token : null);
  const text = daily
    ? shareDaily(state.day, zone, state.score, results.map((result) => result.points))
    : shareEndless(state.score, state.played);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied("yes");
      setTimeout(() => setCopied("no"), 2_500);
    } catch {
      setCopied("failed");
    }
  }

  return (
    <main className="log">
      <div className="log-inner">
        <header className="log-top">
          <button type="button" className="icon-button" onClick={onHome} aria-label="Home">
            <House size={20} />
          </button>
          <p>{daily ? `Descent #${state.day}, ${dayLabel(state.day)}` : `Endless Flight, ${state.played} rounds`}</p>
        </header>

        <section className="total" style={{ "--tier": rank.color } as React.CSSProperties}>
          <TierIcon points={rank.points} size={104} />
          <h1>
            {metres(state.score)} <span>m</span>
          </h1>
          <p>
            {daily && `of ${MAX_DEPTH.toLocaleString("en-GB")} m. You reached ${landmarkAt(zone, state.score * 10)}.`}
            {!daily && (state.score >= record.bestEndless && state.score > 0 ? "Your best Endless Flight yet." : `Your best is ${metres(record.bestEndless)} m.`)}
          </p>
          <p className="rank">{rank.name}</p>
          {daily && (
            <div className="strip" role="img" aria-label={results.map((result) => tierFor(result.points).name).join(", ")}>
              {results.map((result) => (
                <TierIcon key={result.index} points={result.points} size={30} />
              ))}
            </div>
          )}
        </section>

        <div className="share">
          <button type="button" className="button gold" onClick={copy}>
            {copied === "yes" ? <Check size={20} /> : <Copy size={20} />}
            {copied === "yes" ? "Copied" : "Share Flight Log"}
          </button>
          <a className="button plain" href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={20} />
            WhatsApp
          </a>
        </div>
        {copied === "failed" && <textarea className="copy-fallback" readOnly rows={5} value={text} aria-label="Copy this text" onFocus={(event) => event.target.select()} />}

        {standing && <Curve standing={standing} score={state.score} />}

        <section>
          <h2>{daily ? "Round by round" : "Last rounds"}</h2>
          <ol className="rounds">
            {results.map((result) => {
              const tier = tierFor(result.points);
              return (
                <li key={result.index}>
                  <TierIcon points={result.points} size={36} />
                  <div>
                    <h3>{result.question}</h3>
                    <p className="answer">
                      {result.typed ? result.countedAs ?? result.typed : "No answer"}
                      <span style={{ color: tier.color }}>{result.points ? `${tier.name}, ${result.points}` : "Miss"}</span>
                    </p>
                    <p className="missed">
                      <b>{result.revealedGem.name}</b> {result.points === 100 ? "was the other 100. " : "was the 100. "}
                      {result.revealedGem.fact}
                    </p>
                    <Crowd result={result} stats={stats?.questions[result.index]} />
                    <Examples result={result} />
                    <FlagAnswer token={flight.token} result={result} suggest />
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        <footer className="log-foot">
          {daily && (
            <p>
              Next Descent in <Countdown />
              {record.streak > 1 && <span>{record.streak} days in a row</span>}
            </p>
          )}
          <button type="button" className="button plain wide" onClick={onEndless}>
            <InfinityIcon size={20} />
            {daily ? "Play Endless Flight" : "Fly again"}
          </button>
        </footer>
      </div>
    </main>
  );
}
