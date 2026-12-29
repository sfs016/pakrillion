"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Scene } from "@/lib/scene/scene";
import { TIERS } from "@/lib/tiers";
import type { Points } from "@/lib/types";
import { TierIcon } from "./PixelIcon";

interface Props {
  scene: Scene;
  /** What the answer earned, or null while there is nothing to tell yet. */
  points: Points | null;
  /** The answer on its way down. Without one, the pilot is already where they belong. */
  falling?: string;
  onPass?: (tier: number) => void;
  onSkip?: () => void;
}

/**
 * The only up-and-down scale in the game: what this one answer is worth. The
 * scene owns the heights, so the pilot's boots and these lines can't disagree.
 */
export function Ladder({ scene, points, falling, onPass, onSkip }: Props) {
  const [rungs, setRungs] = useState(() => scene.rungs());
  const [reached, setReached] = useState(-1);
  const tag = useRef<HTMLParagraphElement>(null);
  const pass = useRef(onPass);
  pass.current = onPass;
  const fell = falling !== undefined;

  useLayoutEffect(() => {
    const measure = () => {
      scene.resize();
      setRungs(scene.rungs());
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [scene]);

  useEffect(() => {
    if (!fell) return;
    let passed = -1;
    let frame = 0;
    const draw = () => {
      const pilot = scene.pilot();
      if (tag.current) {
        // A long answer stays on screen even near the edge.
        const half = tag.current.offsetWidth / 2 + 8;
        const x = Math.max(half, Math.min(window.innerWidth - half, pilot.x));
        tag.current.style.transform = `translate(${x}px, ${pilot.chest}px) translate(-50%, -100%)`;
      }
      const heights = scene.rungs();
      // A closing keyboard or a hidden toolbar moves the ground.
      setRungs((old) => (old[5] === heights[5] ? old : heights));
      while (passed + 1 < TIERS.length && pilot.boots >= heights[passed + 1] - 0.5) {
        passed++;
        setReached(passed);
        pass.current?.(passed);
      }
      frame = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(frame);
  }, [scene, fell]);

  const earned = TIERS.findIndex((tier) => tier.points === points);
  const lit = fell ? reached : earned;
  const landed = lit >= 0 && lit === earned;

  const lines = (
    <ul className={`rungs${points === null ? " waiting" : ""}${landed ? " landed" : ""}`} aria-hidden="true">
      {TIERS.map((tier, index) => (
        <li key={tier.points} className={index === lit ? "here" : index < lit ? "passed" : undefined} style={{ "--tier": tier.color, top: rungs[index] } as React.CSSProperties}>
          <span>
            <TierIcon points={tier.points} size={20} />
            <em>{tier.name}</em>
            <b>{tier.points}</b>
          </span>
        </li>
      ))}
    </ul>
  );
  if (!fell) return lines;
  return (
    <button type="button" className="fall" onClick={onSkip} aria-label="Skip to your score">
      {lines}
      <p ref={tag} style={{ "--tier": TIERS[lit]?.color } as React.CSSProperties}>
        <q>{falling}</q>
      </p>
    </button>
  );
}
