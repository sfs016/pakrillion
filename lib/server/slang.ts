/** Other ways to read what a player typed, tried only when the text itself matches nothing. */

const EMOJI: Record<string, string> = {
  "🥭": "mango", "🍚": "rice", "🍛": "curry", "🍗": "chicken", "🥚": "egg", "🍳": "egg", "🥛": "milk", "☕": "chai", "🍵": "chai",
  "🫖": "chai", "🍞": "bread", "🫓": "naan", "🥔": "potato", "🍅": "tomato", "🧅": "onion", "🧄": "garlic", "🌶": "chilli",
  "🥕": "carrot", "🥒": "cucumber", "🍆": "brinjal", "🍋": "lemon", "🍌": "banana", "🍎": "apple", "🍇": "grapes", "🍉": "watermelon",
  "🍊": "orange", "🍓": "strawberry", "🍍": "pineapple", "🍑": "peach", "🍐": "pear", "🍒": "cherry", "🥥": "coconut", "🥜": "peanut",
  "🌰": "chestnut", "🍯": "honey", "🍦": "ice cream", "🍨": "ice cream", "🍪": "biscuit", "🍰": "cake", "🍩": "donut", "🍕": "pizza",
  "🍔": "burger", "🍟": "fries", "🐟": "fish", "🐠": "fish", "🦐": "prawn", "🧂": "salt",
  "🐄": "cow", "🐮": "cow", "🐃": "buffalo", "🐐": "goat", "🐑": "sheep", "🐪": "camel", "🐫": "camel", "🐎": "horse", "🐴": "horse",
  "🐕": "dog", "🐶": "dog", "🐈": "cat", "🐱": "cat", "🐒": "monkey", "🐵": "monkey", "🐆": "leopard", "🐅": "tiger", "🦁": "lion",
  "🐘": "elephant", "🐍": "snake", "🦂": "scorpion", "🐢": "turtle", "🐊": "crocodile", "🐻": "bear", "🐺": "wolf", "🦊": "fox",
  "🦅": "eagle", "🦉": "owl", "🦜": "parrot", "🦚": "peacock", "🕊": "dove", "🦆": "duck", "🐓": "rooster", "🐔": "chicken",
  "🦩": "flamingo", "🐧": "penguin", "🦇": "bat", "🌹": "rose", "🌻": "sunflower", "🌷": "tulip", "🪷": "lotus", "🌸": "cherry blossom",
  "☀": "sun", "🌞": "sun", "🌙": "moon", "🌕": "moon", "⭐": "star", "🌟": "star", "🪐": "saturn", "🌍": "earth", "🌎": "earth",
  "🌏": "earth", "☄": "comet", "🌌": "galaxy", "🕳": "black hole", "🚗": "car", "🏍": "motorbike", "🚲": "bicycle", "🚌": "bus",
  "🚂": "train", "✈": "plane", "🛺": "rickshaw", "🏏": "bat", "⚽": "football", "🏑": "hockey", "🎾": "tennis", "🏊": "swimming",
  "🥊": "boxing", "🏹": "archery", "🎸": "guitar", "🎹": "piano", "🥁": "drum", "🎺": "trumpet", "🎻": "violin", "📱": "phone",
  "🔦": "torch", "🕯": "candle", "💡": "light", "📚": "books", "✏": "pencil", "👟": "shoes", "🌧": "rain", "🕌": "mosque",
};

/** Things people say around an answer, in the order they are peeled off. */
const BEFORE =
  /^(?:u+h*m+|u+h+|h+m+|er+m*|ok(?:ay)?|so|like|oh|arr?e+y?|yaa?r|bhai|bro|maybe|probably|perhaps|definitely|obviously|shayad|i think|i guess|i say|i would say|is it|it is|its|it s|the answer is|answer is|answer|my answer is|mera khayal hai|mere khayal (?:se|mein|main)|lagta hai|شاید|میرے خیال (?:میں|سے))\s+/;
const AFTER =
  /\s+(?:i think|i guess|maybe|probably|obviously|definitely|please|plz|pls|lol|lmao|ha(?:ha)+|idk|right|yaa?r|bhai|bro|na|naa|hai|hai na|ho ?ga|hoga|shayad|innit|ہے|شاید)$/;

const LOOKALIKES: Record<string, string> = { "0": "o", "1": "i", "3": "e", "4": "a", "5": "s", "7": "t", "8": "b", "@": "a", $: "s", "!": "i" };

function peel(text: string): string {
  let current = text;
  for (let turn = 0; turn < 6; turn++) {
    const next = current.replace(BEFORE, "").replace(AFTER, "").trim();
    if (next === current || !next) break;
    current = next;
  }
  return current;
}

function fromEmoji(text: string): string {
  const pieces = Array.from(new Intl.Segmenter("en", { granularity: "grapheme" }).segment(text), ({ segment }) => segment);
  const flag = Array.from(pieces[0] ?? "", (letter) => (letter.codePointAt(0) ?? 0) - 0x1f1e6 + 65);
  if (flag.length === 2 && flag.every((code) => code >= 65 && code <= 90)) {
    return new Intl.DisplayNames("en", { type: "region" }).of(String.fromCharCode(...flag)) ?? "";
  }
  const names = pieces.map((piece) => EMOJI[piece] ?? EMOJI[piece.replace(/[\ufe0f\u{1f3fb}-\u{1f3ff}]/gu, "")] ?? "").filter(Boolean);
  return names[0] ?? "";
}

export function rewordings(input: string): string[] {
  const text = input.toLowerCase().replace(/['’`‘]/g, "").replace(/[.,?؟!…~*"“”()]+/g, " ").replace(/\s+/g, " ").trim();
  const tries = new Set<string>();
  const peeled = peel(text);
  tries.add(peeled);
  // "biryaniiiii" and "Laaahore": no word in the bank has a letter three times.
  const short = peeled.replace(/(\p{L})\1{2,}/gu, "$1");
  tries.add(short);
  tries.add(short.replace(/(\p{L})\1+/gu, "$1"));
  if (/[a-z]/i.test(input) && /[0134578@$!]/.test(input)) {
    tries.add(peel(input.toLowerCase().replace(/(?<=\S)!+$/, "").replace(/[0134578@$!]/g, (sign) => LOOKALIKES[sign])));
  }
  if (/^(?:\p{L} ){2,}\p{L}$/u.test(peeled)) tries.add(peeled.replace(/ /g, ""));
  if (!/[\p{L}\p{N}]/u.test(input)) tries.add(fromEmoji(input));
  tries.delete("");
  tries.delete(input);
  return [...tries];
}
