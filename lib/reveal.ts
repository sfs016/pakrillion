import type { SyntheticEvent } from "react";

/** Brings something just opened into view, moving no further than it has to. */
export function reveal(element: Element): void {
  const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  requestAnimationFrame(() => element.scrollIntoView({ block: "nearest", behavior: smooth ? "smooth" : "auto" }));
}

export function showOpened(event: SyntheticEvent<HTMLDetailsElement>): void {
  // A row inside another one reports to both.
  if (event.target === event.currentTarget && event.currentTarget.open) reveal(event.currentTarget);
}
