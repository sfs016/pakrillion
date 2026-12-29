"use client";

import { ENDLESS_LIVES, ENDLESS_METER } from "@/lib/config";
import { TIERS } from "@/lib/tiers";
import { TierIcon } from "./PixelIcon";
import { Sheet } from "./Sheet";

export function HelpSheet({ onClose }: { onClose: () => void }) {
  return (
    <Sheet title="How to play" onClose={onClose}>
      <p>Name something that fits the question. The fewer people who would think of it, the further you fall and the more you score.</p>
      <h3>How good are you?</h3>
      <ul className="ladder">
        {[...TIERS].reverse().map((tier) => (
          <li key={tier.points} style={{ "--tier": tier.color } as React.CSSProperties}>
            <TierIcon points={tier.points} size={34} />
            <span>
              <strong>
                {tier.name} {tier.points < 100 && <em>{tier.meaning}</em>}
              </strong>
              <small>{tier.blurb}</small>
            </span>
            <b>{tier.points}</b>
          </li>
        ))}
      </ul>
      <p>
        <strong>Daily Descent:</strong> the same seven questions for everyone, 25 seconds each. New at midnight in Pakistan.
      </p>
      <p>
        <strong>Endless Flight:</strong> {ENDLESS_LIVES} lives. A miss costs one, and {ENDLESS_METER} points win one back.
      </p>
      <p>English, Roman Urdu and most Urdu names all work, and spelling is forgiving.</p>
    </Sheet>
  );
}
