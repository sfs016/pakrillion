import { describe, expect, it } from "vitest";
import { getPrompt } from "@/data/prompts";
import { editDistance, matchAnswer, soundKey } from "@/lib/server/match";

function match(promptId: string, input: string): string {
  const result = matchAnswer(getPrompt(promptId)!, input);
  if (result.type === "none") return "none";
  return `${result.type}:${result.type === "suggest" ? result.label : result.candidate.name}`;
}

describe("matching", () => {
  it("ignores case, punctuation, accents and filler words", () => {
    expect(match("pak-cities", "  LAHORE!! ")).toBe("exact:Lahore");
    expect(match("dramas", "the parizaad")).toBe("exact:Parizaad");
    expect(match("breakfast", "Halwa-Puri")).toBe("exact:Halwa Puri");
    expect(match("football-clubs", "Atlético Madrid")).toBe("exact:Atletico Madrid");
  });

  it.each(["biryani", "biriyani", "biryaani", "biryanee", "Biryany"])("hears %s as biryani", (spelling) => {
    expect(match("handi-karahi", spelling)).toBe("exact:Biryani");
  });

  it.each([
    ["mithai", "gulaab jamun", "Gulab Jamun"],
    ["pak-cities", "Faislabad", "Faisalabad"],
    ["street-food", "gol gapay", "Gol Gappa"],
    ["iftar", "pakoray", "Pakora"],
  ])("%s: accepts or offers %s", (id, typed, expected) => {
    expect(match(id, typed).toLowerCase()).toMatch(new RegExp(`:${expected.slice(0, 5)}`, "i"));
  });

  it("offers a typo instead of assuming it", () => {
    expect(match("pak-cities", "Peshwar")).toBe("suggest:Peshawar");
    expect(match("singers", "Abida Parvene")).toBe("suggest:Abida Parveen");
  });

  it("never turns Sultan into Multan without asking", () => {
    expect(match("pak-cities", "Sultan")).not.toMatch(/^exact/);
    expect(soundKey("multan")).not.toBe(soundKey("sultan"));
  });

  it("does not stretch short words into other answers", () => {
    expect(match("pak-cities", "Hat")).toBe("none");
    expect(match("elements", "Zink Floyd")).toBe("none");
  });

  it("finds a known excuse inside a sentence", () => {
    expect(match("late-excuse", "sorry sir there was VIP movement on shahrah e faisal")).toBe("exact:VIP movement");
    expect(match("late-excuse", "my tyre got a puncture")).toBe("exact:Tyre Puncture");
  });

  it("asks before trimming a factual answer", () => {
    expect(match("pak-cities", "Lahore Cantt")).toBe("suggest:Lahore");
  });

  it.each([
    ["pak-cities", "کراچی", "Karachi"],
    ["pak-cities", "کوئٹہ", "Quetta"],
    ["pak-cities", "میرے خیال میں لاہور", "Lahore"],
    ["pak-cities", "कराची", "Karachi"],
    ["peaks-7000", "راکاپوشی", "Rakaposhi"],
    ["handi-karahi", "بریانی", "Biryani"],
    ["fruit", "آم", "Mango"],
    ["mithai", "گلاب جامن", "Gulab Jamun"],
    ["dramas", "میرے پاس تم ہو", "Mere Paas Tum Ho"],
    ["writers", "سعادت حسن منٹو", "Saadat Hasan Manto"],
    ["clothing", "کھسہ", "Khussa"],
    ["asia-countries", "নেপাল", "Nepal"],
  ])("%s: scores %s as typed in its own script", (id, typed, expected) => {
    expect(match(id, typed)).toBe(`exact:${expected}`);
  });

  it.each([
    ["handi-karahi", "b1ryani", "Biryani"],
    ["handi-karahi", "biryaniiiii!!!", "Biryani"],
    ["handi-karahi", "b i r y a n i", "Biryani"],
    ["pak-cities", "umm i think its karachi yaar", "Karachi"],
    ["pak-cities", "shayad multan hai", "Multan"],
    ["fruit", "🥭", "Mango"],
    ["asia-countries", "🇯🇵", "Japan"],
  ])("%s: understands %s", (id, typed, expected) => {
    expect(match(id, typed)).toBe(`exact:${expected}`);
  });

  it.each([
    ["pak-cities", "سلطان"],
    ["pak-cities", "پتہ نہیں"],
    ["handi-karahi", "کتاب"],
    ["birds", "کتا"],
    ["asia-countries", "🇫🇷"],
  ])("%s: does not mistake %s for an answer", (id, typed) => {
    expect(match(id, typed)).toBe("none");
  });

  it("rejects nonsense and empty input", () => {
    for (const input of ["", "   ", "!!!", "asdfghjkl", "🙂"]) expect(match("pak-cities", input)).toBe("none");
  });

  it("counts a swap as one slip and stops at the limit", () => {
    expect(editDistance("lahroe", "lahore", 2)).toBe(1);
    expect(editDistance("abcdef", "uvwxyz", 2)).toBe(3);
  });
});
