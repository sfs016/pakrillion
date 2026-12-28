"use client";

import { useEffect, useRef } from "react";
import { TIERS } from "@/lib/tiers";
import type { Points } from "@/lib/types";
import { TierIcon } from "./PixelIcon";

interface Props {
  answer: string;
  points: Points;
  /** How much of the fall is done, 0 to 1. */
  progress: () => number;
  onPass: (tier: number) => void;
  onSkip: () => void;
}

/** Where the answer hangs on screen, and how much of the screen 100 points fill. */
const TAG_AT = 0.27;
const SPREAD = 1.1;

/** The suspense: the answer falls past each tier line before we say where it stopped. */
export function Fall({ answer, points, progress, onPass, onSkip }: Props) {
  const lines = useRef<(HTMLLIElement | null)[]>([]);
  const tag = useRef<HTMLParagraphElement>(null);
  const pass = useRef(onPass);
  pass.current = onPass;

  useEffect(() => {
    let passed = -1;
    let frame = 0;
    const draw = () => {
      const height = window.innerHeight;
      const reached = points * progress();
      TIERS.forEach((tier, index) => {
        const line = lines.current[index];
        if (!line) return;
        line.style.transform = `translateY(${Math.round(height * (TAG_AT + ((tier.points - reached) / 100) * SPREAD))}px)`;
        if (index > passed && reached >= tier.points - 0.01) {
          passed = index;
          line.classList.add("passed");
          tag.current?.style.setProperty("--tier", tier.color);
          pass.current(index);
        }
      });
      frame = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(frame);
  }, [points, progress]);

  return (
    <button type="button" className="fall" onClick={onSkip} aria-label="Skip to your score">
      <ul aria-hidden="true">
        {TIERS.map((tier, index) => (
          <li
            key={tier.points}
            ref={(node) => {
              lines.current[index] = node;
            }}
            style={{ "--tier": tier.color } as React.CSSProperties}
          >
            <span>
              <TierIcon points={tier.points} size={20} />
              {tier.name}
              <b>{tier.points}</b>
            </span>
          </li>
        ))}
      </ul>
      <p ref={tag} style={{ top: `${TAG_AT * 100}%` }}>
        <q>{answer}</q>
      </p>
    </button>
  );
}
