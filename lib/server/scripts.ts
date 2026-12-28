/**
 * Reads answers typed in Urdu, Hindi, Bangla, Punjabi or Gujarati letters.
 *
 * Both sides become a string of sounds: consonants in lower case (S = sh,
 * C = ch) and vowels as A, O or I. Urdu leaves short vowels out, so an answer
 * matches when the consonants are the same and its written vowels appear, in
 * order, in the Roman spelling.
 */
export interface Reading {
  /** Consonants only. */
  outline: string;
  /** Consonants and vowels. */
  full: string;
}

const URDU: Record<string, string> = {
  ا: "A", آ: "A", أ: "A", و: "O", ؤ: "O", ی: "I", ي: "I", ى: "I", ے: "I", ئ: "I",
  ب: "b", پ: "p", ت: "t", ٹ: "t", ث: "s", ج: "j", چ: "C", خ: "k", د: "d", ڈ: "d", ذ: "z", ر: "r", ڑ: "r",
  ز: "z", ژ: "z", س: "s", ش: "S", ص: "s", ض: "z", ط: "t", ظ: "z", غ: "g", ف: "f", ق: "k", ک: "k", ك: "k",
  گ: "g", ل: "l", م: "m", ن: "n", ں: "n",
};

/** The Indian scripts share one layout, so Devanagari's table reads them all. */
const DEVANAGARI: Record<string, string> = {
  "अ": "", "आ": "A", "ा": "A", "इ": "I", "ई": "I", "ि": "I", "ी": "I", "ए": "I", "ऐ": "I", "े": "I", "ै": "I",
  "उ": "O", "ऊ": "O", "ु": "O", "ू": "O", "ओ": "O", "औ": "O", "ो": "O", "ौ": "O", "ॉ": "O", "ऑ": "O",
  "ं": "n", "ँ": "n", "ੰ": "n", "क": "k", "ख": "k", "ग": "g", "घ": "g", "ङ": "n", "च": "C", "छ": "C", "ज": "j", "झ": "j", "ञ": "n",
  "ट": "t", "ठ": "t", "ड": "d", "ढ": "d", "ण": "n", "त": "t", "थ": "t", "द": "d", "ध": "d", "न": "n",
  "प": "p", "फ": "f", "ब": "b", "भ": "b", "म": "m", "य": "I", "र": "r", "ल": "l", "ळ": "l", "व": "O",
  "श": "S", "ष": "S", "स": "s",
};
const DOTTED: Record<string, string> = { "ज": "z", "ड": "r", "ढ": "r" };
const DEVANAGARI_START = 0x0900;
const GUJARATI_END = 0x0aff;
const BLOCK = 0x80;

const melt = (text: string) => text.replace(/nb/g, "mb").replace(/np/g, "mp");
const squeeze = (text: string) => melt(text).replace(/(.)\1+/g, "$1");

const consonants = (sound: string) => sound.replace(/[AOI]/g, "");

function readWord(word: string): string {
  // A letter doubled by a joining mark (बिल्ली) is one sound; two bare letters (ممتاز) are two.
  const letters = Array.from(word.normalize("NFD").replace(/(.)[\u094d\u09cd\u0a4d\u0acd]\1/gu, "$1").replace(/\u0627\u0653/g, "آ"));
  let sound = "";
  letters.forEach((letter, index) => {
    const code = letter.codePointAt(0)!;
    if (code >= DEVANAGARI_START && code <= GUJARATI_END) {
      const base = String.fromCodePoint(DEVANAGARI_START + (code % BLOCK));
      const dotted = letters[index + 1]?.codePointAt(0)! % BLOCK === 0x3c;
      sound += (dotted && DOTTED[base]) || (DEVANAGARI[base] ?? "");
    } else {
      // A closing he after a consonant is an "a": کوئٹہ is Quetta.
      const closing = letter === "ہ" && index === letters.length - 1 && !/[AOI]$/.test(sound);
      sound += URDU[letter] ?? (closing ? "A" : "");
    }
  });
  // A leading alif only carries the vowel that follows, which can be any.
  return melt(/^\u0627/.test(word) ? sound.replace(/^A/, "") : sound).replace(/([AOI])\1+/g, "$1");
}

/** The words of an answer as sounds, or nothing if it is not in these scripts. */
export function scriptReading(input: string, nasals = true): string[] {
  if (!/[\u0620-\u06ff\u0900-\u0aff]/.test(input)) return [];
  // A nasal mark is often only a hum on the vowel: करांची is Karachi.
  return (nasals ? input : input.replace(/[\u06ba\u0901\u0902\u0a02\u0a70\u0982]/g, ""))
    .normalize("NFC")
    .split(/[^\p{L}\p{M}]+/u)
    .map(readWord)
    .filter(Boolean);
}

/** The same sounds from a Roman spelling that `normalize` has cleaned. */
export function romanReading(key: string): Reading {
  const full = key
    .replace(/ /g, "")
    .replace(/tion\b/g, "Sn")
    .replace(/sh/g, "S")
    .replace(/ch/g, "C")
    .replace(/ph/g, "f")
    .replace(/ck/g, "k")
    .replace(/c(?=[eiy])/g, "s")
    .replace(/[cq]/g, "k")
    .replace(/x/g, "ks")
    .replace(/h/g, "")
    .replace(/a/g, "A")
    .replace(/[ouwv]/g, "O")
    .replace(/[eiy]/g, "I")
    .replace(/[^a-zSCAOI]/g, "");
  return { full: squeeze(full), outline: consonants(squeeze(full)) };
}

/** English "bank", "college" and "traffic" change vowels in Urdu, so A is flexible. */
const VOWELS: Record<string, string> = { A: "AO", O: "OA", I: "IA" };

/**
 * How many vowels of the Roman spelling were left unwritten, or -1 if the two
 * do not sound alike. Fewer is closer. `strict` wants the written vowels as
 * they are, which tells Quetta from Kohat.
 */
export function unwritten(sound: string, roman: Reading, strict = false): number {
  if (roman.outline.length === 0 || consonants(sound) !== roman.outline) return -1;
  let at = 0;
  for (const letter of sound) {
    const accepted = (!strict && VOWELS[letter]) || letter;
    while (at < roman.full.length && !accepted.includes(roman.full[at])) at++;
    if (at === roman.full.length) return -1;
    at++;
  }
  return roman.full.length - sound.length;
}
