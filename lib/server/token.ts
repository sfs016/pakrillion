import "server-only";
import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";
import type { GameState } from "@/lib/types";

/**
 * A game lives in an encrypted token that the browser carries but can't read
 * or edit: the score, the clock and the current prompt are all the server's.
 */
export interface Session extends GameState {
  /** Unique per token, so one can only be spent once. */
  nonce: string;
  seed: number;
  /** When the current prompt was shown; null between rounds. */
  startedAt: number | null;
  /** Extra time granted for "Did you mean?" */
  bonusMs: number;
  /** Spelling offered in "Did you mean?", waiting for a yes or no. */
  pending: string | null;
  /** Points per finished round. */
  marks: number[];
}

let warned = false;

function secret(): Buffer {
  // The deployment id keeps a fresh Vercel project playable, but it isn't truly
  // secret and changes on every deploy. Set SESSION_SECRET before launch.
  const value = process.env.SESSION_SECRET ?? process.env.VERCEL_DEPLOYMENT_ID;
  if (!process.env.SESSION_SECRET && process.env.NODE_ENV === "production" && !warned) {
    warned = true;
    console.warn("SESSION_SECRET is not set: game sessions are only weakly protected.");
  }
  return createHash("sha256").update(value ?? "pakrillion-local-development").digest();
}

export function seal(session: Omit<Session, "nonce">): string {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", secret(), iv);
  const payload = JSON.stringify({ ...session, nonce: iv.toString("hex") });
  const body = Buffer.concat([cipher.update(payload, "utf8"), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), body]).toString("base64url");
}

export function unseal(token: unknown): Session | null {
  if (typeof token !== "string" || token.length > 4_000) return null;
  try {
    const raw = Buffer.from(token, "base64url");
    const decipher = createDecipheriv("aes-256-gcm", secret(), raw.subarray(0, 12), { authTagLength: 16 });
    decipher.setAuthTag(raw.subarray(12, 28));
    const text = Buffer.concat([decipher.update(raw.subarray(28)), decipher.final()]).toString("utf8");
    return JSON.parse(text) as Session;
  } catch {
    return null;
  }
}
