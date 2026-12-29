"use client";

import { Sheet } from "./Sheet";

interface Props {
  daily: boolean;
  score: number;
  onLeave: () => void;
  onClose: () => void;
}

/** Leaving mid-question costs something, so say what before it happens. */
export function LeaveSheet({ daily, score, onLeave, onClose }: Props) {
  return (
    <Sheet title={daily ? "Leave this question?" : "End this flight?"} onClose={onClose}>
      <p>
        {daily
          ? "Its clock keeps running. If it runs out before you’re back, it counts as a miss. Your score is safe, and the other questions wait for you."
          : `Your ${score} points still count, but an Endless Flight can’t be picked up again.`}
      </p>
      <div className="more">
        <button type="button" className="button main" autoFocus onClick={onClose}>
          Keep playing
        </button>
        <button type="button" className="button plain" onClick={onLeave}>
          {daily ? "Leave" : "End flight"}
        </button>
      </div>
    </Sheet>
  );
}
