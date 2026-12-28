"use client";

import { ENDLESS_LIVES, ENDLESS_METER } from "@/lib/config";
import { TIERS } from "@/lib/tiers";
import { TierIcon } from "./PixelIcon";
import { Sheet } from "./Sheet";

export function HelpSheet({ onClose }: { onClose: () => void }) {
  return (
    <Sheet title="How to fly" onClose={onClose}>
      <p>
        You get a question, a moment to read it, then 25 seconds. Type one answer. It has to be right, but the fewer people who’d think of it, the
        further you glide.
      </p>
      <ul className="ladder">
        {TIERS.map((tier) => (
          <li key={tier.points}>
            <TierIcon points={tier.points} size={34} />
            <span>
              <strong>{tier.name}</strong>
              <small>{tier.blurb}</small>
            </span>
            <b>{tier.points}</b>
          </li>
        ))}
      </ul>
      <p>
        A miss or an empty box scores nothing. Every point is 10 metres, so seven perfect answers take you the full 7,000.
      </p>
      <p>
        <strong>Daily Descent</strong> is the same seven questions for everyone, once a day, new at midnight in Pakistan.{" "}
        <strong>Endless Flight</strong> gives you {ENDLESS_LIVES} lives. A miss costs one, and every {ENDLESS_METER} points
        can win one back.
      </p>
      <p>Spelling is forgiving. English, Roman Urdu and most names in Urdu script all work.</p>
    </Sheet>
  );
}
