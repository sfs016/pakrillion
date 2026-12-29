"use client";

import { ArrowLeft, CalendarDays, Check, ChevronDown, Copy, House, Infinity as InfinityIcon, MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { dayLabel, msUntilNextDay } from "@/lib/day";
import type { Flight, PlayerRecord } from "@/lib/saves";
import { MAX_SCORE, shareDaily, shareEndless, whatsAppLink } from "@/lib/share";
import { RANKS, rankIndex, tierFor } from "@/lib/tiers";
import { showOpened } from "@/lib/reveal";
import type { QuestionStats, RoundResult } from "@/lib/types";
import { useDayStats } from "@/lib/useDayStats";
import { Crowd } from "./Crowd";
import { Curve } from "./Curve";
import { Drops } from "./Drops";
import { FlagAnswer } from "./FlagAnswer";
import { TierIcon } from "./PixelIcon";
import { RankLadder } from "./RankLadder";
import { Examples } from "./ResultCard";

interface Props {
  flight: Flight;
  /** Today's Descent number. */
  today: number;
  /** Whether shared results carry the game's address. */
  link: boolean;
  record: PlayerRecord;
  onHome: () => void;
  onEndless: () => void;
  onPast: () => void;
  /** Opened from the list of days, so the way out leads back to it. */
  fromPast: boolean;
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

export function FlightLog({ flight, today, link, record, onHome, onEndless, onPast, fromPast }: Props) {
  const { state, results, standing } = flight;
  const daily = state.mode === "daily";
  const { tier: rank, line } = RANKS[rankIndex(state.score, state.played)];
  const [copied, setCopied] = useState<"no" | "yes" | "failed">("no");
  const stats = useDayStats(daily && state.over ? flight.token : null);
  const text = daily
    ? shareDaily(state.day, state.score, link)
    : shareEndless(state.score, state.played, link);
  const average = record.recent.length ? Math.round(record.recent.reduce((sum, score) => sum + score, 0) / record.recent.length) : null;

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
          <button type="button" className="icon-button" onClick={onHome} aria-label={fromPast ? "Back to past days" : "Home"}>
            {fromPast ? <ArrowLeft size={20} /> : <House size={20} />}
          </button>
          <p>{daily ? `Descent #${state.day}, ${dayLabel(state.day)}` : `Endless Flight, ${state.played} rounds`}</p>
        </header>

        <section className="total" style={{ "--tier": rank.color } as React.CSSProperties}>
          <h1>
            {state.score}
            <small>{daily ? `out of ${MAX_SCORE}` : state.score > 0 && state.score >= record.bestEndless ? "your best yet" : `best ${record.bestEndless}`}</small>
          </h1>
          <p className="rank">
            <TierIcon points={rank.points} size={60} />
            <strong>{rank.name}</strong>
            {rank.points === 100 && <span>{rank.meaning}</span>}
          </p>
          <p className="line">{line}</p>
        </section>

        {standing && <Curve standing={standing} score={state.score} today={state.day === today} />}
        <Drops results={results.slice(-7)} />

        <div className="share">
          <button type="button" className="button main" onClick={copy}>
            {copied === "yes" ? <Check size={20} /> : <Copy size={20} />}
            {copied === "yes" ? "Copied" : "Copy result"}
          </button>
          <a className="button plain" href={whatsAppLink(text)} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={20} />
            WhatsApp
          </a>
        </div>
        {copied === "failed" && <textarea className="copy-fallback" readOnly rows={6} value={text} aria-label="Copy this text" onFocus={(event) => event.target.select()} />}

        <section>
          <h2>{daily ? "Your answers" : "Last rounds"}</h2>
          <p className="hint">
            {stats && stats.players > 1
              ? `${stats.players.toLocaleString("en-GB")} players so far, averaging ${Math.round(stats.average)}. Tap an answer for what they said.`
              : "Tap one for what you missed, or to tell us an answer should count."}
          </p>
          <ol className="rounds">
            {results.map((result) => (
              <li key={result.index}>
                <AnswerRow result={result} token={flight.token} stats={stats?.questions[result.index]} />
              </li>
            ))}
          </ol>
        </section>

        <RankLadder score={state.score} rounds={state.played} daily={daily} />

        <footer className="log-foot">
          {daily && state.day === today && (
            <dl className="stats">
              <div>
                <dt>Streak</dt>
                <dd>{record.streak}</dd>
              </div>
              <div>
                <dt>Best</dt>
                <dd>{record.bestDaily}</dd>
              </div>
              <div>
                <dt>Average</dt>
                <dd>{average ?? state.score}</dd>
              </div>
              <div>
                <dt>Next Descent</dt>
                <dd>
                  <Countdown />
                </dd>
              </div>
            </dl>
          )}
          <div className="more">
            <button type="button" className="button plain" onClick={onEndless}>
              <InfinityIcon size={20} />
              {daily ? "Endless Flight" : "Fly again"}
            </button>
            <button type="button" className="button plain" onClick={onPast}>
              <CalendarDays size={20} />
              Past days
            </button>
          </div>
        </footer>
      </div>
    </main>
  );
}

/** One line per answer; opening it shows what you missed. */
function AnswerRow({ result, token, stats }: { result: RoundResult; token: string; stats?: QuestionStats }) {
  const tier = tierFor(result.points);
  return (
    <details style={{ "--tier": tier.color } as React.CSSProperties} onToggle={showOpened}>
      <summary>
        <TierIcon points={result.points} size={30} />
        <span>
          <small>{result.question}</small>
          <strong>{result.typed ? (result.countedAs ?? result.typed) : "No answer"}</strong>
          {result.rarityPercent !== null && <small>{result.rarityPercent}% said this</small>}
        </span>
        <b>{result.points}</b>
        <ChevronDown size={18} aria-hidden="true" />
      </summary>
      <div className="more-on">
        <p>
          <strong>{result.revealedGem.name}</strong> {result.points === 100 ? "was the other 100. " : "was worth 100. "}
          {result.revealedGem.fact}
        </p>
        <Crowd result={result} stats={stats} />
        <Examples result={result} open />
        <FlagAnswer token={token} result={result} suggest />
      </div>
    </details>
  );
}
