"use client";

import { useRef, useState } from "react";
import { api } from "@/lib/api";
import { MAX_ANSWER_LENGTH, MAX_NOTE_LENGTH } from "@/lib/config";
import { reveal } from "@/lib/reveal";
import type { RoundResult } from "@/lib/types";

interface Props {
  token: string;
  result: RoundResult;
  /** Also offer a form for an answer the player didn't type in the round. */
  suggest?: boolean;
}

/** Sent this visit, so the result card and the flight log agree. */
const sent = new Set<string>();

export function FlagAnswer({ token, result, suggest = false }: Props) {
  const form = useRef<HTMLFormElement>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [open, setOpen] = useState(false);
  const [answer, setAnswer] = useState("");
  const [note, setNote] = useState("");
  // Flights saved before this existed don't know their question's id.
  if (!result.promptId) return null;

  const rejected = [...(result.tried ?? []), ...(result.points === 0 && result.typed ? [result.typed] : [])];
  const flaggable = [...new Map(rejected.map((text) => [text.toLowerCase(), text])).values()];
  const keyOf = (text: string) => `${result.promptId}:${text.toLowerCase()}`;

  async function send(text: string, why?: string): Promise<boolean> {
    setBusy(true);
    setMessage("");
    try {
      const { accepted } = await api.report({ token, promptId: result.promptId, answer: text, note: why });
      sent.add(keyOf(text));
      setMessage(accepted ? `Good news: that already counts, as ${accepted}.` : "Sent for review. Shukriya!");
      return true;
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "That didn’t send. Try again.");
      return false;
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flag">
      {flaggable.map((text) => (
        <button key={text} type="button" className="link" disabled={busy || sent.has(keyOf(text))} onClick={() => void send(text)}>
          {sent.has(keyOf(text)) ? `“${text}” sent` : `“${text}” should count`}
        </button>
      ))}
      {suggest && !open && (
        <button type="button" className="link" onClick={() => setOpen(true)}>
          Suggest an answer
        </button>
      )}
      {open && (
        <form
          ref={form}
          // The keyboard covers half a phone, so wait for it before scrolling.
          onFocus={() => setTimeout(() => form.current && reveal(form.current), 350)}
          onSubmit={async (event) => {
            event.preventDefault();
            if (busy || !answer.trim()) return;
            if (await send(answer.trim(), note.trim() || undefined)) {
              setAnswer("");
              setNote("");
              setOpen(false);
            }
          }}
        >
          <input value={answer} onChange={(event) => setAnswer(event.target.value)} maxLength={MAX_ANSWER_LENGTH} placeholder="Missing answer" aria-label="Missing answer" autoFocus />
          <input value={note} onChange={(event) => setNote(event.target.value)} maxLength={MAX_NOTE_LENGTH} placeholder="Why it counts (optional)" aria-label="Why it counts (optional)" />
          <button type="submit" className="button plain" disabled={busy || !answer.trim()}>
            Send
          </button>
        </form>
      )}
      {message && <p role="status">{message}</p>}
    </div>
  );
}
