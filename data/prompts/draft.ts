import type { Category, Prompt } from "@/lib/types";
import { prompt } from "./build";

/**
 * A question as it is drafted and approved. Same shape as the hand-written
 * files, plus where each fact came from, so a reviewer can check it.
 */
export interface Draft {
  id: string;
  category: Category;
  question: string;
  /** ["Name|alias", "fact", "https://source"]. Open questions may leave the source out. */
  gems: string[][];
  /** ["Name|alias", "comeback"] */
  traps: string[][];
  chai: string;
  galli: string;
  hidden: string;
  summit: string;
  open?: boolean;
  /** The list holds every right answer, so it may be short. */
  finite?: boolean;
  /** Play it on this date only, such as "2027-08-14". */
  on?: string;
  /** Pages the answer list was checked against. */
  sources?: string[];
  /** Anything the reviewer should look at twice. */
  note?: string;
}

export function fromDraft(draft: Draft): Prompt {
  return prompt(draft.id, draft.category, draft.question, {
    gems: draft.gems.map(([name, fact]) => [name, fact]),
    traps: draft.traps.map(([name, quip]) => [name, quip]),
    chai: draft.chai,
    galli: draft.galli,
    hidden: draft.hidden,
    summit: draft.summit,
    open: draft.open,
  });
}
