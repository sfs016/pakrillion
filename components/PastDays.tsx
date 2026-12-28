"use client";

import { ChevronRight, House } from "lucide-react";
import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { ROUNDS_PER_DAY } from "@/lib/config";
import { dayLabel } from "@/lib/day";
import { saves, type PlayerRecord } from "@/lib/saves";
import { Pips } from "./Pips";

interface Props {
  today: number;
  record: PlayerRecord;
  busy: boolean;
  onHome: () => void;
  /** Opens a finished Descent, or flies one that isn't. */
  onOpen: (day: number) => void;
}

const PAGE = 14;

/** Where the list was left, for coming back from a day. */
const left = { shown: PAGE, scroll: 0 };

/** Every Descent so far. Finished ones open; the rest can still be flown, answers unseen. */
export function PastDays({ today, record, busy, onHome, onOpen }: Props) {
  const [shown, setShown] = useState(left.shown);
  const list = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    list.current!.scrollTop = left.scroll;
  }, []);
  const days = useMemo(
    () => Array.from({ length: Math.min(shown, today) }, (_, index) => today - index).map((day) => ({ day, flight: saves.daily(day) })),
    [today, shown],
  );
  return (
    <main ref={list} className="log" onScroll={(event) => (left.scroll = event.currentTarget.scrollTop)}>
      <div className="log-inner">
        <header className="log-top">
          <button type="button" className="icon-button" onClick={() => {
              Object.assign(left, { shown: PAGE, scroll: 0 });
              onHome();
            }} aria-label="Home">
            <House size={20} />
          </button>
          <h1>Past days</h1>
        </header>
        <dl className="stats">
          <div>
            <dt>Streak</dt>
            <dd>{record.streak}</dd>
          </div>
          <div>
            <dt>Best streak</dt>
            <dd>{record.bestStreak}</dd>
          </div>
          <div>
            <dt>Best Daily</dt>
            <dd>{record.bestDaily}</dd>
          </div>
          <div>
            <dt>Best Endless</dt>
            <dd>{record.bestEndless}</dd>
          </div>
        </dl>
        <ol className="days">
          {days.map(({ day, flight }) => (
            <li key={day}>
              <button type="button" disabled={busy} onClick={() => onOpen(day)}>
                <span>
                  <strong>{day === today ? "Today" : dayLabel(day)}</strong>
                  <small>Descent #{day}</small>
                </span>
                {flight ? <Pips results={flight.results} /> : <em>Not played yet</em>}
                <b className={flight?.state.over ? undefined : "go"}>
                  {flight?.state.over ? flight.state.score : flight ? `${flight.state.played}/${ROUNDS_PER_DAY}` : "Play"}
                </b>
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ol>
        {shown < today && (
          <button type="button" className="button plain wide" onClick={() => setShown((left.shown = shown + PAGE))}>
            Show earlier days
          </button>
        )}
        <p className="hint">Open a day to see your answers and what else counted. Playing an old one won’t change your streak.</p>
      </div>
    </main>
  );
}
