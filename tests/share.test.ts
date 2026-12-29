import { describe, expect, it } from "vitest";
import { shareDaily, shareEndless, whatsAppLink } from "@/lib/share";

describe("shared results", () => {
  it("explains the score to someone who has never played", () => {
    expect(shareDaily(2, 385)).toBe(
      [
        "I scored 385 out of 700 on Pakrillion #2 🪂",
        "🟩🟩🟩🟩⬜⬜⬜",
        "Rank: Main Character (The star)",
        "",
        "The rarer your answer, the more you score. Can you beat me?",
        "https://pakrillion.vercel.app",
      ].join("\n"),
    );
  });

  it("fills the bar only for a perfect game", () => {
    const bar = (score: number) => shareDaily(1, score).split("\n")[1];
    expect(bar(0)).toBe("⬜⬜⬜⬜⬜⬜⬜");
    expect(bar(10)).toBe("🟩⬜⬜⬜⬜⬜⬜");
    expect(bar(685)).toBe("🟩🟩🟩🟩🟩🟩⬜");
    expect(bar(700)).toBe("🟩🟩🟩🟩🟩🟩🟩");
  });

  it("leaves the address out when asked", () => {
    expect(shareDaily(1, 300, false)).not.toContain("http");
    expect(shareEndless(300, 5, false)).not.toContain("http");
  });

  it("counts a single endless round properly", () => {
    expect(shareEndless(0, 1)).toContain("in 1 round of");
  });

  it("hands WhatsApp the exact text, skipping the redirect that breaks emoji", () => {
    const text = shareDaily(2, 385);
    const url = new URL(whatsAppLink(text));
    expect(url.host).toBe("api.whatsapp.com");
    expect(url.searchParams.get("text")).toBe(text);
  });
});
