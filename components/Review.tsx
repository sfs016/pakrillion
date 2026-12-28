"use client";

import { useCallback, useEffect, useState } from "react";
import { MAX_ANSWER_LENGTH } from "@/lib/config";
import { TIERS } from "@/lib/tiers";
import type { ReviewItem, ReviewQueue } from "@/lib/types";
import "@/app/review/review.css";

const KEY = "pakrillion:review-key";
const BANDS = TIERS.filter((tier) => [10, 30, 60, 85].includes(tier.points));

type Call = (body: object) => Promise<unknown>;

export function Review() {
  const [password, setPassword] = useState("");
  const [key, setKey] = useState<string | null>(null);
  const [queue, setQueue] = useState<ReviewQueue | null>(null);
  const [error, setError] = useState("");

  const call = useCallback(async (secret: string, body: object) => {
    const response = await fetch("/api/review", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-review-key": encodeURIComponent(secret) },
      body: JSON.stringify(body),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error ?? "Something went wrong.");
    return data;
  }, []);

  const load = useCallback(
    async (secret: string) => {
      setError("");
      try {
        setQueue((await call(secret, { action: "list" })) as ReviewQueue);
        setKey(secret);
        localStorage.setItem(KEY, secret);
      } catch (cause) {
        setError(cause instanceof Error ? cause.message : "Something went wrong.");
      }
    },
    [call],
  );

  useEffect(() => {
    const saved = localStorage.getItem(KEY);
    if (saved) void load(saved);
  }, [load]);

  if (!queue || !key) {
    return (
      <main className="review">
        <h1>Review answers</h1>
        <form
          className="review-login"
          onSubmit={(event) => {
            event.preventDefault();
            void load(password);
          }}
        >
          <label htmlFor="review-key">Review password</label>
          <input id="review-key" type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} />
          <button type="submit" className="button gold" disabled={!password}>
            Open
          </button>
        </form>
        {error && <p role="alert">{error}</p>}
      </main>
    );
  }

  const act: Call = (body) => call(key, body);
  const drop = (item: ReviewItem) => setQueue((old) => old && { ...old, items: old.items.filter((other) => other !== item) });
  const flagged = queue.items.filter((item) => item.flags > 0);
  const missed = queue.items.filter((item) => item.flags === 0);
  const list = (items: ReviewItem[]) => (
    <ul>
      {items.map((item) => (
        <Item key={`${item.promptId}:${item.text}`} item={item} question={queue.questions[item.promptId]} act={act} onDone={() => drop(item)} />
      ))}
    </ul>
  );

  return (
    <main className="review">
      <header>
        <h1>Review answers</h1>
        <button type="button" className="button plain" onClick={() => void load(key)}>
          Refresh
        </button>
        <button
          type="button"
          className="button plain"
          onClick={() => {
            localStorage.removeItem(KEY);
            setPassword("");
            setKey(null);
            setQueue(null);
          }}
        >
          Lock
        </button>
      </header>
      {error && <p role="alert">{error}</p>}

      <h2>Flagged by players ({flagged.length})</h2>
      {flagged.length ? list(flagged) : <p>Nothing waiting. New flags and suggestions show up here.</p>}

      <h2>Typed and rejected, not flagged ({missed.length})</h2>
      {missed.length ? list(missed) : <p>Rejected answers show up here once they’ve been typed twice.</p>}

      <h2>Added so far ({queue.added.length})</h2>
      <ul>
        {queue.added.map((item) => (
          <li key={`${item.promptId}:${item.spelling}`} className="review-added">
            <span>
              <strong>{item.spelling}</strong> {item.points === null ? `is another spelling of ${item.name}` : `counts as ${item.name}, ${item.points} points`}
              <small>{item.question}</small>
            </span>
            <button
              type="button"
              className="link"
              onClick={async () => {
                try {
                  await act({ action: "remove", promptId: item.promptId, text: item.spelling });
                  await load(key);
                } catch (cause) {
                  setError(cause instanceof Error ? cause.message : "That didn’t save.");
                }
              }}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}

interface ItemProps {
  item: ReviewItem;
  question: ReviewQueue["questions"][string];
  act: Call;
  onDone: () => void;
}

function Item({ item, question, act, onDone }: ItemProps) {
  const [name, setName] = useState(item.text);
  const [sameAs, setSameAs] = useState(item.closeTo ?? "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function decide(body: object) {
    setBusy(true);
    setError("");
    try {
      await act({ promptId: item.promptId, text: item.text, ...body });
      onDone();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "That didn’t save.");
      setBusy(false);
    }
  }

  return (
    <li className="review-item">
      <p className="review-question">{question.question}</p>
      <h3>{item.text}</h3>
      <p className="review-counts">
        {item.flags > 0 && `Flagged by ${item.flags}. `}
        {item.misses > 0 && `Rejected ${item.misses} ${item.misses === 1 ? "time" : "times"}. `}
        <a href={`https://www.google.com/search?q=${encodeURIComponent(`${item.text} ${question.question.replace(/^Name (an? )?/, "")}`)}`} target="_blank" rel="noopener noreferrer">
          Look it up
        </a>
      </p>
      {item.note && <blockquote>{item.note}</blockquote>}
      <fieldset disabled={busy}>
        <label>
          New answer, shown as
          <input value={name} maxLength={MAX_ANSWER_LENGTH} onChange={(event) => setName(event.target.value)} />
        </label>
        <div className="review-bands">
          {BANDS.map((tier) => (
            <button key={tier.points} type="button" className="button plain" style={{ color: tier.color }} disabled={!name.trim()} onClick={() => void decide({ action: "add", name, points: tier.points })}>
              {tier.name} {tier.points}
            </button>
          ))}
        </div>
        <label>
          Or another spelling of
          <select value={sameAs} onChange={(event) => setSameAs(event.target.value)}>
            <option value="">Pick an answer</option>
            {question.answers.map((answer) => (
              <option key={answer.name} value={answer.name}>
                {answer.name} ({answer.points})
              </option>
            ))}
          </select>
        </label>
        <div className="review-bands">
          <button type="button" className="button plain" disabled={!sameAs} onClick={() => void decide({ action: "add", name: sameAs, points: null })}>
            Add as spelling
          </button>
          <button type="button" className="button plain" onClick={() => void decide({ action: "dismiss" })}>
            Dismiss
          </button>
        </div>
      </fieldset>
      {error && <p role="alert">{error}</p>}
    </li>
  );
}
