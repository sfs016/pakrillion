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
        more it’s worth.
      </p>
      <h3>Who else would know that?</h3>
      <ul className="ladder">
        {[...TIERS].reverse().map((tier) => (
          <li key={tier.points} style={{ "--tier": tier.color } as React.CSSProperties}>
            <TierIcon points={tier.points} size={34} />
            <span>
              <strong>{tier.name}</strong>
              <small>
                {tier.meaning}. {tier.blurb}.
              </small>
            </span>
            <b>{tier.points}</b>
          </li>
        ))}
      </ul>
      <p>
        You land on the level your answer earned. A miss or an empty box never leaves the top. The seven boxes at the top of the screen add up
        your game, and seven perfect answers make 700.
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
