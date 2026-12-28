"use client";

import { useEffect, useRef, useState } from "react";
import { MAX_ANSWER_LENGTH, ROUND_MS } from "@/lib/config";
import type { PublicRound } from "@/lib/types";

interface Props {
  round: PublicRound;
  /** performance.now() time when the clock runs out. */
  deadline: number;
  /** performance.now() time when the clock starts. */
  readUntil: number;
  busy: boolean;
  suggestion: string | null;
  /** Changes on each rejected try, to replay the shake. */
  notice: { id: number; text: string } | null;
  onSubmit: (answer: string) => void;
  onConfirm: (yes: boolean) => void;
  onTimeUp: (typed: string) => void;
  onSecond: (secondsLeft: number) => void;
}

export function RoundCard({ round, deadline, readUntil, busy, suggestion, notice, onSubmit, onConfirm, onTimeUp, onSecond }: Props) {
  const [answer, setAnswer] = useState("");
  const [left, setLeft] = useState(() => Math.max(0, deadline - performance.now()));
  const input = useRef<HTMLInputElement>(null);
  const yes = useRef<HTMLButtonElement>(null);
  const latest = useRef({ answer, onTimeUp, onSecond });
  latest.current = { answer, onTimeUp, onSecond };

  useEffect(() => {
    if (busy) return;
    let fired = false;
    let lastSecond = Infinity;
    const timer = setInterval(() => {
      const now = Math.max(0, deadline - performance.now());
      setLeft(now);
      const second = Math.ceil(now / 1000);
      if (second < lastSecond) {
        if (lastSecond !== Infinity && second > 0 && second <= 5) latest.current.onSecond(second);
        lastSecond = second;
      }
      if (now === 0 && !fired) {
        fired = true;
        clearInterval(timer);
        latest.current.onTimeUp(latest.current.answer.trim());
      }
    }, 50);
    return () => clearInterval(timer);
  }, [deadline, busy]);

  useEffect(() => {
    if (suggestion) yes.current?.focus({ preventScroll: true });
    else input.current?.focus({ preventScroll: true });
  }, [suggestion, round.promptId]);

  useEffect(() => {
    if (notice) input.current?.select();
  }, [notice]);

  const urgent = left < 5_000;
  const reading = Math.ceil((readUntil - performance.now()) / 1000);
  const shown = reading > 0 ? Math.min(left, ROUND_MS) : left;
  return (
    <section data-ledge="" className={`card round${urgent ? " urgent" : ""}`} aria-labelledby="question">
      <div className="clock" role="timer" aria-label={`${Math.ceil(shown / 1000)} seconds left`}>
        <div className="clock-bar">
          <span style={{ transform: `scaleX(${Math.min(1, left / ROUND_MS)})` }} />
        </div>
        <output aria-hidden="true">{urgent ? (left / 1000).toFixed(1) : Math.ceil(shown / 1000)}</output>
      </div>
      <h2 id="question">{round.question}</h2>
      {suggestion ? (
        <div className="suggest" role="alertdialog" aria-label={`Did you mean ${suggestion}?`}>
          <p>
            Did you mean <strong>{suggestion}</strong>?
          </p>
          <div>
            <button ref={yes} type="button" className="button gold" disabled={busy} onClick={() => onConfirm(true)}>
              Yes, that
            </button>
            <button type="button" className="button plain" disabled={busy} onClick={() => onConfirm(false)}>
              No, keep mine
            </button>
          </div>
        </div>
      ) : (
        <form
          key={notice?.id ?? 0}
          className={notice ? "shake" : undefined}
          onSubmit={(event) => {
            event.preventDefault();
            if (!busy && answer.trim()) onSubmit(answer.trim());
          }}
        >
          <input
            ref={input}
            value={answer}
            onChange={(event) => setAnswer(event.target.value)}
            maxLength={MAX_ANSWER_LENGTH}
            placeholder="Your rarest answer"
            aria-label="Your answer"
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck={false}
            enterKeyHint="send"
            autoFocus
          />
          <button type="submit" className="button gold" disabled={busy || !answer.trim()}>
            {busy ? "Checking" : "Answer"}
          </button>
        </form>
      )}
      <p className={`notice${notice ? " alert" : ""}`} role="status">
        {!suggestion && (notice?.text ?? (reading > 0 ? `The clock starts in ${reading}` : "Speed doesn’t score. Rarity does."))}
      </p>
    </section>
  );
}
