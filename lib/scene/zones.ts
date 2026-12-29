import type { ZoneId } from "../zones";
import { bayer, cloud, gradient, hash, hex, line, makeCanvas, noise, paint, sprite, type RGB } from "./raster";

/** Where the ground line sits on screen once the pilot has landed. */
export const GROUND = 0.86;

/** Logical pixels the camera travels between 0 m and 7,000 m. */
export const TRAVEL = 900;

/** A picture that scrolls at its own speed. `y` is its top at depth 0. */
export interface Layer {
  image: HTMLCanvasElement;
  x: number;
  y: number;
  speed: number;
  /** Sideways drift in pixels per second; the layer wraps around. */
  drift?: number;
  /** Only on the title screen, where nobody is flying past it. */
  title?: boolean;
  /** A kite can be cut loose with a tap. */
  kite?: boolean;
}

export interface Zone {
  /** The row where the landmark starts, before any descent. */
  crown: number;
  /** The row where it can be cut off: the clouds round a mountain, or a front gate. */
  foot: number;
  sky: HTMLCanvasElement;
  skySpeed: number;
  back: Layer[];
  front: Layer[];
}

const GLYPHS: Record<string, string> = {
  K: "101101110101101",
  "1": "010110010010111",
  "2": "111001111100111",
  "6": "111100111101111",
  "8": "111101111101111",
};

/** Capitals three pixels wide, for signs. */
function tinyText(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, colour: string): void {
  ctx.fillStyle = colour;
  Array.from(text, (letter, at) => {
    Array.from(GLYPHS[letter] ?? "", (dot, i) => {
      if (dot === "1") ctx.fillRect(x + at * 4 + (i % 3), y + Math.floor(i / 3), 1, 1);
    });
  });
}

/** Places something that stands on the ground when the pilot lands. */
function grounded(base: number, height: number, speed: number): number {
  return base - height + TRAVEL * speed;
}

function skyLayer(w: number, h: number, speed: number, stops: string[], stars: number): HTMLCanvasElement {
  const height = Math.ceil(h + TRAVEL * speed);
  const [canvas, ctx] = makeCanvas(w, height);
  const shade = gradient(stops.map(hex), 6);
  paint(ctx, w, height, (x, y) => {
    if (stars > 0 && y < height * 0.62) {
      const spark = hash(x, y, 9);
      if (spark > 1 - stars * (1 - y / (height * 0.62))) return spark > 1 - stars * 0.2 ? [255, 246, 214] : [170, 190, 226];
    }
    return shade(y / height, x, y);
  });
  return canvas;
}

function ridge(w: number, h: number, seed: number, rough: number, snowLine: number, colours: string[]): HTMLCanvasElement {
  const [canvas, ctx] = makeCanvas(w, h);
  const [snow, snowShade, rock, rockShade] = colours.map(hex);
  const top = (x: number) =>
    h * 0.5 -
    (noise(x / 34, 0, seed) - 0.5) * h * 0.72 -
    Math.abs(noise(x / 13, 3, seed) - 0.5) * h * 0.34 * rough -
    (noise(x / 4, 7, seed) - 0.5) * 5 * rough;
  paint(ctx, w, h, (x, y) => {
    const edge = top(x);
    if (y < edge) return null;
    const lit = top(x + 2) < top(x - 2) || noise(x / 6, y / 9, seed) > 0.62;
    const below = (y - edge) / h + (noise(x / 5, y / 4, seed + 5) - 0.5) * 0.24;
    if (below < snowLine) return lit ? snow : snowShade;
    return lit !== bayer(x, y) > 0.85 ? rock : rockShade;
  });
  return canvas;
}

function buildK2(w: number, h: number): Zone {
  const ground = Math.round(h * GROUND);

  // K2 itself, as seen from Concordia: a lone, steep pyramid of dark rock,
  // sunlit on one side, with the Shoulder stepping out below the summit.
  const wideScreen = w > 220;
  // A phone is too narrow for the lower slopes to read as a mountain, so the
  // whole peak stays in view there and only sinks slowly into the clouds.
  const speed = wideScreen ? 0.3 : 0.07;
  const summitPad = 16;
  const peakTop = Math.round(h * (wideScreen ? 0.46 : 0.33)) - summitPad;
  const massH = Math.ceil(ground - peakTop + TRAVEL * speed + 24);
  const [mountain, m] = makeCanvas(w, massH);
  const apex = Math.round(w * (wideScreen ? 0.64 : 0.65));
  const sun = hex("#fff3d9");
  const snow = hex("#f1f0f4");
  const blue = hex("#9dbbe8");
  const deep = hex("#6c8dcb");
  const rockLit = hex("#a07f78");
  const rock = hex("#6d5c73");
  const rockDark = hex("#3d3b60");
  const rockInk = hex("#2c2c4d");
  const steep = wideScreen ? 1 : 0.68;
  paint(m, w, massH, (x, row) => {
    const y = row - summitPad;
    if (y < 0) return null;
    const jag = ((noise(y / 8, 1, 4) - 0.5) * 9 + (noise(y / 2.5, 2, 4) - 0.5) * 4) * Math.min(1, y / 14);
    const flare = Math.max(0, y - 70) * 0.35;
    const step = Math.min(1, Math.max(0, (y - 21) / 7)) * 13;
    const left = apex - 1 - (y * 0.86 + flare) * steep - jag;
    const right = apex + 1 + (y * 0.74 + step + flare) * steep + jag;
    if (x < left || x > right) return null;
    // The spine zigzags down from the summit and splits light from shade.
    const spine = apex + Math.abs(((y / 17) % 2) - 1) * Math.min(9, y * 0.3) - 3 + y * 0.05;
    const lit = x < spine;
    // Gullies fan out from the summit; rock bands cross them, tilted.
    const fan = (x - apex) / (y + 12);
    const gully = noise(fan * 13 + 40, y / 30, 3);
    const band = noise(x / 40, (y + (x - apex) * 0.34) / 6.5, 6);
    const grain = (bayer(x, row) - 0.5) * 0.08;
    const cap = Math.max(0, 1 - y / 26) * 0.3;
    // The Black Pyramid: a dark wedge on the right-hand ridge.
    const wedge = !lit && y > 46 && y < 112 && x > right - 6 - (y - 46) * 0.62 && x < right - 2 ? 0.24 : 0;
    const rocky = gully * 0.62 + band * 0.52 + wedge + grain - cap;
    if (x - left < 2 || right - x < 2) return lit ? sun : blue;
    if (rocky > 0.68) return lit ? rock : rockInk;
    if (rocky > 0.545) return lit ? rockLit : rockDark;
    if (lit) return gully < 0.4 || y < 12 ? sun : snow;
    return gully < 0.42 ? blue : deep;
  });
  // Wind tears a plume of snow off the top.
  for (let i = 3; i < 46; i++) {
    const lift = Math.round(Math.sin(i / 7) * 1.5 - i * 0.12);
    const thick = 1 + Math.round(noise(i / 5, 0, 15) * 4 * (1 - i / 60));
    for (let k = 0; k < thick; k++) {
      if (bayer(i, k) < i / 48) continue;
      m.fillStyle = k ? "#dfeafb" : "#ffffff";
      m.fillRect(apex + i, summitPad + 1 + lift + k, 1, 1);
    }
  }
  // A sign across the middle, so nobody mistakes it for another mountain.
  const label = "K2 8611";
  const [sign, s] = makeCanvas(label.length * 4 + 5, 11);
  s.fillStyle = "#042418";
  s.fillRect(0, 0, sign.width, sign.height);
  tinyText(s, label, 3, 3, "#ffc93d");

  const far = ridge(w, 120, 21, 1, 0.42, ["#d9e6fa", "#a9c4ea", "#8fb0dd", "#7f9fd0"]);
  const near = ridge(w, 150, 5, 1.2, 0.3, ["#f2f7ff", "#a8c3ea", "#5c6790", "#444d78"]);

  // Side cliffs that rush past in front.
  const cliff = (seed: number, flip: boolean) => {
    const cw = Math.round(24 + w * 0.1);
    const [canvas, ctx] = makeCanvas(cw, 170);
    const lightC = hex("#6d6786");
    const darkC = hex("#3b3a5b");
    const inkC = hex("#292a48");
    const snowC = hex("#eef5ff");
    paint(ctx, cw, 170, (x, y) => {
      const sx = flip ? cw - 1 - x : x;
      const reach = cw * Math.sin((y / 170) * Math.PI) ** 0.8 * (0.62 + noise(y / 15, 0, seed) * 0.5) - (noise(y / 3, 4, seed) * 4);
      if (sx > reach) return null;
      const up = cw * Math.sin(((y - 3) / 170) * Math.PI) ** 0.8 * (0.62 + noise((y - 3) / 15, 0, seed) * 0.5);
      if (y > 3 && sx > up - 3) return snowC;
      const tone = noise(sx / 5, (y + sx) / 9, seed + 1) + (bayer(x, y) - 0.5) * 0.1;
      return tone > 0.62 ? lightC : tone > 0.36 ? darkC : inkC;
    });
    return { canvas, cw };
  };
  const cliffs: Layer[] = [
    [300, true, 11],
    [520, false, 12],
    [760, true, 13],
  ].map(([at, onRight, seed]) => {
    const { canvas, cw } = cliff(seed as number, onRight as boolean);
    return { image: canvas, x: onRight ? w - cw : 0, y: (at as number) * 1.25 + h * 0.5, speed: 1.25 };
  });

  // Baltoro Glacier and Base Camp.
  const campH = h - ground + 60;
  const [camp, c] = makeCanvas(w, campH);
  const ice = [hex("#f4fbff"), hex("#cfe4f7"), hex("#9cc2e6"), hex("#6f98c9")];
  const moraine = [hex("#75708a"), hex("#565371")];
  const groundTop = (x: number) => 52 + (noise(x / 26, 0, 31) - 0.5) * 9;
  paint(c, w, campH, (x, y) => {
    const top = groundTop(x);
    if (y < top) return null;
    const flow = noise((x + Math.sin(y / 9) * 7) / 11, y / 5, 32);
    const near2 = (y - top) / (campH - 52);
    if (Math.abs(((x - w / 2) / w) * (1.1 - near2 * 0.4)) > 0.3 + noise(y / 8, 0, 33) * 0.1) return moraine[flow > 0.5 ? 0 : 1];
    if (y - top < 2) return ice[0];
    return flow > 0.66 ? ice[0] : flow > 0.4 ? ice[1] : flow > 0.2 ? ice[2] : ice[3];
  });
  const tent = ["....a....", "...aab...", "..aaabb..", ".aaakbbb.", "aaakkkbbb"];
  const tents: [number, string, string][] = [
    [0.1, "#ffb224", "#dc7a12"],
    [0.24, "#f0573d", "#b53026"],
    [0.74, "#17a864", "#0b7344"],
    [0.88, "#ffb224", "#dc7a12"],
  ];
  for (const [at, a, b] of tents) {
    const tx = Math.round(w * at) - 4;
    sprite(c, tent, { a, b, k: "#2a2440" }, tx, Math.round(groundTop(tx + 4)) - 2);
  }
  const climber = [".h.", "bbb", ".b.", "k.k"];
  [0.16, 0.31, 0.67, 0.81, 0.94].forEach((at, i) => {
    const px = Math.round(w * at);
    sprite(c, climber, { h: "#b87546", b: ["#e5386d", "#ffb224", "#17a864", "#3aa7e0", "#f0573d"][i], k: "#2a2440" }, px, Math.round(groundTop(px)) - 1);
  });
  // Prayer-flag style bunting, in party colours.
  const bunting = ["#17a864", "#ffffff", "#ffb224", "#e5386d", "#3aa7e0"];
  c.fillStyle = "#4a4568";
  c.fillRect(Math.round(w * 0.14), 34, 1, 22);
  c.fillRect(Math.round(w * 0.86), 34, 1, 22);
  for (let x = Math.round(w * 0.14); x < w * 0.86; x++) {
    const t = (x / w - 0.14) / 0.72;
    const y = Math.round(34 + Math.sin(t * Math.PI) * 9);
    c.fillStyle = "#4a4568";
    c.fillRect(x, y, 1, 1);
    if (x % 6 < 3) {
      c.fillStyle = bunting[Math.floor(x / 6) % 5];
      c.fillRect(x, y + 1, 1, x % 6 === 1 ? 4 : 3);
    }
  }

  const clouds: Layer[] = [];
  const puff = (at: number, x: number, size: number, sp: number, seed: number, drift: number) => {
    clouds.push({ image: cloud(size, size * 0.42, seed, "#ffffff", "#e3ecfb", "#b4c8ec"), x: x * w, y: at * sp + h * 0.55, speed: sp, drift });
  };
  puff(-60, 0.02, 62, 0.7, 1, 1.6);
  puff(10, 0.7, 50, 0.8, 2, -1.2);
  puff(150, 0.35, 78, 0.9, 3, 1.4);
  puff(230, 0.05, 56, 1, 4, -1.8);
  puff(330, 0.62, 84, 0.95, 5, 1.1);
  puff(470, 0.2, 60, 1.1, 6, -1.5);
  puff(640, 0.6, 52, 1, 7, 1.3);
  // On a phone the clouds hide the foot of the mountain for the whole flight.
  const deck: Layer[] = [
    { image: cloudSea(w, h, ["#ffffff", "#dfeafb", "#c3d4f3"], true), x: 0, y: h * 0.6, speed: 0.07 },
    { image: near, x: 0, y: grounded(ground + 40, 150, 0.22), speed: 0.22 },
    { image: cloudSea(w, h, ["#ffffff", "#e8f0fd", "#d0ddf6"], true, 23), x: 0, y: h * 0.78, speed: 0.12 },
  ];
  const sea: Layer = { image: cloudSea(w, 84, ["#ffffff", "#dfeafb", "#b9ccf0"]), x: 0, y: h * 0.86, speed: 0.62 };

  return {
    crown: peakTop + summitPad,
    foot: Math.round(h * 0.6) + 22,
    sky: skyLayer(w, h, 0.12, ["#1b2f73", "#2f5fb0", "#5c9fd9", "#a8d6ea", "#ffe9c4", "#ffcfa3"], 0.006),
    skySpeed: 0.12,
    back: [
      { image: far, x: 0, y: h * 0.72, speed: 0.12 },
      ...(wideScreen ? [deck[1]] : []),
      ...clouds.slice(0, 2),
      { image: mountain, x: 0, y: peakTop, speed },
      { image: sign, x: apex - Math.floor(sign.width / 2), y: peakTop + summitPad + (wideScreen ? 48 : 46), speed, title: true },
      ...(wideScreen ? [sea] : deck),
      ...clouds.slice(2, 4),
      { image: camp, x: 0, y: ground - 52 + TRAVEL, speed: 1 },
    ],
    front: [...cliffs, ...clouds.slice(4)],
  };
}

/** The bank of cloud that each landmark pokes out of on the title screen. */
function cloudSea(w: number, h: number, colours: string[], endless = false, seed = 0): HTMLCanvasElement {
  const [canvas, ctx] = makeCanvas(w, h);
  const [top, mid, low] = colours.map(hex);
  const edge = (x: number) => 9 + Math.abs(Math.sin(x / 11 + 1 + seed)) * -6 + Math.abs(Math.sin(x / 6.3 + seed)) * -3 + noise(x / 20, 0, 77 + seed) * 12;
  paint(ctx, w, h, (x, y) => {
    const e = edge(x);
    if (y < e) return null;
    // The underside is ragged cloud too, with a shadow along its hem.
    const hem = endless ? h : h * 0.6 + Math.abs(Math.sin(x / 17 + 2)) * 9 + noise(x / 13, 2, 79) * h * 0.26;
    if (y > hem) return null;
    if (y > hem - 3) return mid;
    const t = (y - e) / 26 + (noise(x / 9, y / 4, 78) - 0.5) * 0.7;
    return t < 0.18 ? top : t < 0.62 ? mid : low;
  });
  return canvas;
}

function buildLahore(w: number, h: number): Zone {
  const ground = Math.round(h * GROUND);
  const wideScreen = w > 220;

  // Old city skyline with lit windows.
  const cityH = 74;
  // Dark streets below the skyline, seen until the park rises to cover them.
  const [city, cc] = makeCanvas(w, cityH + 140);
  cc.fillStyle = "#1d1140";
  cc.fillRect(0, cityH, w, 140);
  cc.fillStyle = "#ffc861";
  for (let i = 0; i < w; i++) {
    if (hash(i, 9, 46) > 0.5) cc.fillRect(i, cityH + 4 + Math.floor(hash(i, 8, 46) * 130), 1, 1);
  }
  for (const [row, tint, lamp] of [
    [0, "#3b2460", "#d98a4e"],
    [1, "#2a1a4c", "#ffc861"],
  ] as const) {
    let x = -3;
    for (let i = 0; x < w; i++) {
      const bw = 7 + Math.floor(hash(i, row, 41) * 11);
      const bh = 16 + Math.floor(hash(i, row, 42) * (row ? 22 : 38));
      cc.fillStyle = tint;
      cc.fillRect(x, cityH - bh, bw, bh);
      if (hash(i, row, 43) > 0.7) {
        cc.fillRect(x + 2, cityH - bh - 4, 3, 4);
      }
      cc.fillStyle = lamp;
      for (let wy = cityH - bh + 3; wy < cityH - 4; wy += 5) {
        for (let wx = x + 2; wx < x + bw - 2; wx += 4) if (hash(wx, wy, 44 + row) > 0.6) cc.fillRect(wx, wy, 1, 2);
      }
      x += bw + (hash(i, row, 45) > 0.8 ? 2 : 0);
    }
  }

  const { image: mosque, width: mosqueW, height: mosqueH } = drawBadshahi();
  const walled = drawWalledCity(w);

  const { image: minar, width: minarW, height: minarH } = drawMinar();

  // Pigeons, let out from the rooftops in the evening.
  const [flock, fl] = makeCanvas(58, 26);
  for (let i = 0; i < 15; i++) {
    const bx = 2 + Math.floor(hash(i, 0, 95) * 52);
    const by = 3 + Math.floor(hash(i, 1, 95) * 20);
    const up = i % 3 !== 0;
    fl.fillStyle = i % 4 ? "#f4d9d0" : "#caa3c4";
    fl.fillRect(bx, by, 2, 1);
    fl.fillRect(bx - 1, by + (up ? -1 : 1), 1, 1);
    fl.fillRect(bx + 2, by + (up ? -1 : 1), 1, 1);
  }

  // Iqbal Park.
  const parkH = h - ground + 30;
  const [park, p] = makeCanvas(w, parkH);
  const lawn = [hex("#1f7a45"), hex("#186339"), hex("#124c30")];
  const path = [hex("#d9b48a"), hex("#b98d6c")];
  paint(p, w, parkH, (x, y) => {
    if (y < 22) return null;
    const d = (y - 22) / (parkH - 22);
    const off = Math.abs(x - w / 2);
    if (off < 7 + d * 30) return path[noise(x / 4, y / 2, 51) > 0.55 ? 1 : 0];
    if (off < 9 + d * 32) return hex("#f4e2c0");
    const stripe = Math.floor((x - w / 2) / (9 + d * 14)) % 2 === 0;
    const n = noise(x / 3, y / 2, 52);
    return y < 24 ? lawn[0] : stripe ? lawn[n > 0.7 ? 0 : 1] : lawn[n > 0.6 ? 1 : 2];
  });
  const tree = ["..ggg..", ".gGggg.", "gGgggdg", "ggggddg", ".ggddd.", "...t...", "...t...", "...t..."];
  for (let i = 0; i < w / 13; i++) {
    const tx = Math.round(i * 13 + hash(i, 0, 61) * 6);
    if (Math.abs(tx - w / 2) > 18) sprite(p, tree, { g: "#17683f", G: "#2f9a5b", d: "#0e4a31", t: "#50303a" }, tx - 3, 15);
  }
  for (const side of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const lx = Math.round(w / 2 + side * (15 + i * 14));
      const ly = 27 + i * 9;
      p.fillStyle = "#2a1a4c";
      p.fillRect(lx, ly - 9, 1, 10);
      p.fillStyle = "#ffe08a";
      p.fillRect(lx - 1, ly - 11, 3, 3);
      p.fillStyle = "rgba(255,214,110,.22)";
      p.fillRect(lx - 3, ly - 13, 7, 7);
    }
  }
  const person = [".h.", "bbb", "bbb", "k.k"];
  for (let i = 0; i < Math.min(12, w / 11); i++) {
    const px = Math.round(6 + i * (w / Math.min(12, w / 11)));
    if (Math.abs(px - w / 2) < 14) continue;
    sprite(p, person, { h: "#b87546", b: ["#fff1dd", "#e5386d", "#ffb224", "#3aa7e0", "#17a864"][i % 5], k: "#24183c" }, px, 27 + Math.round(hash(i, 1, 62) * 14));
  }

  // A rickshaw and a chai stall by the path.
  const rickshaw = [
    "...yyyyyyyy...",
    "..yYYYYYYYYy..",
    ".gwwkggggggg..",
    ".gwwkgkkkkgg..",
    "ggggggkkkkgg..",
    "gGrGbGyGrGbGG.",
    "gggggggggggggl",
    ".kok......kok.",
    "..k........k..",
  ];
  sprite(p, rickshaw, { y: "#ffc93d", Y: "#ffe08a", g: "#17a864", G: "#0b7344", w: "#bfe9ff", k: "#24183c", r: "#e5386d", b: "#3aa7e0", o: "#8a7fa0", l: "#fff0a8" }, Math.round(w * 0.5 + 20), 28);
  const stall = [
    "rwrwrwrwrwrwr",
    "rwrwrwrwrwrwr",
    ".k....s....k.",
    ".k...s.....k.",
    ".k.h.pp.cc.k.",
    ".k.b.pp.cc.k.",
    "ooooooooooooo",
    "oOOOOOOOOOOOo",
    "oOOOOOOOOOOOo",
  ];
  sprite(p, stall, { r: "#e5386d", w: "#fff1dd", k: "#50303a", s: "#e6d3e0", h: "#b87546", b: "#3aa7e0", p: "#c9c3d6", c: "#ffb224", o: "#7a4a2b", O: "#a8683a" }, Math.round(w * 0.5 - 38), 26);

  // Basant kites.
  const kites: Layer[] = [];
  const kiteColours = ["#e5386d", "#ffb224", "#17a864", "#3aa7e0", "#ff7a3d", "#b56cff"];
  for (let i = 0; i < 18; i++) {
    const size = 5 + Math.floor(hash(i, 1, 71) * 4);
    const [canvas, k] = makeCanvas(size * 2 + 1, size * 2 + 30);
    const a = kiteColours[i % 6];
    const b = kiteColours[(i * 5 + 2) % 6];
    for (let y = 0; y <= size * 2; y++) {
      const half = y <= size ? y : size * 2 - y;
      k.fillStyle = a;
      k.fillRect(size - half, y, half * 2 + 1, 1);
      k.fillStyle = b;
      k.fillRect(size, y, half + 1, 1);
    }
    k.fillStyle = "#fff1dd";
    k.fillRect(size, 1, 1, size * 2 - 1);
    k.fillStyle = a;
    k.fillRect(size - 1, size * 2 + 1, 3, 2);
    k.fillStyle = "rgba(255,241,221,.35)";
    line(k, size, size * 2 + 2, Math.max(0, size - 6 + (i % 5) * 3), size * 2 + 29);
    const sp = 0.75 + hash(i, 4, 71) * 0.5;
    // Two are up before you jump. A phone's sky is too small for them and the title.
    const at = wideScreen && i < 2 ? -110 + i * 36 : 40 + i * 46;
    kites.push({ kite: true, image: canvas, x: hash(i, 2, 71) * (w - 16), y: at * sp + h * 0.6, speed: sp, drift: hash(i, 3, 71) > 0.5 ? 2.2 : -1.8 });
  }

  const clouds: Layer[] = [
    [-70, 0.55, 66, 0.55, 1],
    [30, -0.05, 74, 0.7, 2],
    [120, 0.6, 58, 0.85, 3],
    [250, 0.1, 64, 0.95, 4],
    [400, 0.55, 50, 1.05, 5],
  ].map(([at, x, size, sp, seed]) => ({
    image: cloud(size, size * 0.4, seed + 20, "#ffd2c4", "#b273b4", "#6a4596"),
    x: x * w,
    y: at * sp + h * 0.62,
    speed: sp,
    drift: seed % 2 ? 1.4 : -1.1,
  }));

  const [moon, mo] = makeCanvas(26, 26);
  paint(mo, 26, 26, (x, y) => {
    const d = Math.hypot(x - 12.5, y - 12.5);
    const cut = Math.hypot(x - 17, y - 9.5);
    if (d < 12 && cut > 10) return noise(x / 3, y / 3, 81) > 0.7 ? hex("#ffe3a0") : hex("#fff6d6");
    return null;
  });

  // Lahore stands in view from the start and rises a little as the pilot drops.
  const minarX = Math.round(w * (wideScreen ? 0.9 : 0.85) - minarW / 2);
  const minarStart = h * (wideScreen ? 0.36 : 0.44);
  const minarSpeed = (minarStart - (ground + 4 - minarH)) / TRAVEL;
  const mosqueSpeed = wideScreen ? 0.05 : 0.02;
  return {
    crown: grounded(ground + 2, mosqueH, mosqueSpeed),
    foot: grounded(ground + 2, 14, mosqueSpeed),
    sky: skyLayer(w, h, 0.05, ["#0d0a30", "#1e1452", "#47217a", "#8c3486", "#d4506a", "#ff8f5c", "#ffc27a"], 0.011),
    skySpeed: 0.05,
    back: [
      { image: moon, x: w * (wideScreen ? 0.5 : 0.48), y: h * (wideScreen ? 0.12 : 0.45), speed: 0.03 },
      { image: city, x: 0, y: grounded(ground + 2, cityH, mosqueSpeed * 0.7), speed: mosqueSpeed * 0.7 },
      ...clouds.slice(0, 1),
      { image: mosque, x: Math.round(w * (wideScreen ? 0.6 : 0.34) - mosqueW / 2), y: grounded(ground + 2, mosqueH, mosqueSpeed), speed: mosqueSpeed },
      { image: flock, x: 0, y: h * 0.6, speed: 0.06, drift: 9 },
      { image: walled, x: 0, y: grounded(ground + 6, 40, 0.13), speed: 0.13 },
      { image: minar, x: minarX, y: minarStart, speed: minarSpeed },
      ...clouds.slice(wideScreen ? 1 : 2, 3),
      { image: park, x: 0, y: ground - 22 + TRAVEL, speed: 1 },
      ...kites.filter((_, i) => i % 3 !== 0),
    ],
    front: [...clouds.slice(3), ...kites.filter((_, i) => i % 3 === 0)],
  };
}

/**
 * Badshahi Mosque from the courtyard: red sandstone, white marble domes, a
 * tall central arch and a minaret at each corner.
 */
function drawBadshahi(): { image: HTMLCanvasElement; width: number; height: number } {
  const width = 204;
  const height = 112;
  const [image, ctx] = makeCanvas(width, height + 150);
  const cx = 102;
  const stone = ["#d8664f", "#b4453f", "#8a3140", "#5e2140"].map(hex);
  const marble = ["#fffaf0", "#ffe6cf", "#e3b7b4", "#a87a9c"].map(hex);
  const glow = hex("#ffc45e");
  const hollow = hex("#3a1534");
  const gold = hex("#ffd257");
  /** Light falls from the left; `u` runs -1..1 across a round shape. */
  const round = (ramp: RGB[], u: number, x: number, y: number): RGB => {
    const v = u * 0.95 + (bayer(x, y) - 0.5) * 0.3;
    return ramp[v < -0.42 ? 0 : v < 0.16 ? 1 : v < 0.62 ? 2 : 3];
  };
  const BULB = [0.03, 0.12, 0.34, 0.6, 0.8, 0.93, 1, 0.99, 0.93, 0.84, 0.76];
  const bulb = (t: number) => {
    const at = Math.min(9.999, Math.max(0, t * 10));
    const low = Math.floor(at);
    return BULB[low] + (BULB[low + 1] - BULB[low]) * (at - low);
  };
  const domes = [
    { x: cx - 45, base: 66, r: 13, tall: 25 },
    { x: cx + 45, base: 66, r: 13, tall: 25 },
    { x: cx, base: 52, r: 18, tall: 34 },
  ];
  const arch = (dx: number, y: number, half: number, top: number): boolean => {
    if (dx > half || y < top) return false;
    const spring = top + half * 1.25;
    return y >= spring || dx <= half * Math.sqrt(1 - ((spring - y) / (spring - top)) ** 1.5);
  };

  paint(ctx, width, height, (x, y) => {
    const off = x - cx;
    const a = Math.abs(off);

    // Corner minarets, a storey at a time, each under a marble pavilion.
    for (const at of [9, width - 10]) {
      const d = x - at;
      const b = Math.abs(d);
      if (y < 4 && y >= 0 && b === 0) return gold;
      if (y >= 4 && y < 11 && b <= 5 * bulb((y - 4) / 7)) return round(marble, d / 5, x, y);
      if (y >= 11 && y < 13 && b <= 6) return marble[0];
      if (y >= 13 && y < 18 && b <= 4) return b === 4 || b === 0 ? marble[1] : hollow;
      const half = y < 46 ? 5 : y < 78 ? 6 : 7;
      if (y >= 18 && b <= half + 1) {
        if (y === 18 || y === 46 || y === 78) return marble[0];
        if (y === 19 || y === 47 || y === 79) return marble[2];
        if (b <= half) return b < 2 && y % 14 > 8 ? hollow : round(stone, d / half, x, y);
      }
    }

    // The tall central gateway stands in front of the big dome.
    if (a <= 21 && y >= 46) {
      if (a >= 19) return y < 50 ? marble[off < 0 ? 0 : 2] : round(stone, off < 0 ? -0.5 : 0.6, x, y);
      if (y >= 52) {
        if (arch(a, y, 11, 62)) {
          // A lit doorway inside the arch, in its own smaller frame.
          if (arch(a, y, 5, 88)) return glow;
          return arch(a, y, 7, 85) ? stone[1] : y < 78 && (a + y) % 6 === 0 ? stone[3] : hollow;
        }
        if (arch(a, y, 13, 59)) return marble[off < 0 ? 0 : 1];
        if (y === 52 || y === 55 || a === 16) return marble[1];
        return round(stone, off / 34, x, y);
      }
    }
    for (const side of [-1, 1]) {
      const d = off - side * 20;
      if (y >= 38 && y < 46 && Math.abs(d) <= 3 * bulb((y - 38) / 8)) return round(marble, d / 3, x, y);
      if (y >= 35 && y < 38 && d === 0) return gold;
    }

    for (const dome of [domes[2], domes[0], domes[1]]) {
      const d = x - dome.x;
      const top = dome.base - dome.tall;
      if (y >= top - 7 && y < top && d === 0) return gold;
      if ((y === top - 1 || y === top - 2) && Math.abs(d) <= 1) return gold;
      if (y >= top && y < dome.base) {
        const half = dome.r * bulb((y - top) / dome.tall);
        if (Math.abs(d) <= half) return round(marble, d / Math.max(1, half) + Math.sin((d / half) * 9) * 0.1, x, y);
      }
      if (y >= dome.base && y < dome.base + 5 && Math.abs(d) <= dome.r * 0.8) return y === dome.base ? marble[0] : round(stone, d / dome.r, x, y);
    }

    // The prayer hall: arcades either side, battlements along the top.
    if (a <= 82 && y >= 68) {
      if (y < 71) return a % 4 < 2 ? round(stone, off / 120, x, y) : null;
      if (y === 71 || y === 75) return marble[off < 0 ? 1 : 2];
      const bay = ((a - 21) % 12) - 6;
      if (y > 78 && a > 21) {
        if (arch(Math.abs(bay), y, 3.5, 84)) return y > 101 ? glow : hollow;
        if (arch(Math.abs(bay), y, 4.6, 82)) return marble[off < 0 ? 1 : 2];
      }
      return round(stone, off / 110 + (y > 105 ? 0.3 : 0), x, y);
    }
    return null;
  });
  // The walls run on below, until the rooftops hide them.
  ctx.fillStyle = "#4a1a3c";
  ctx.fillRect(2, height, width - 4, 150);
  ctx.fillStyle = "#6b2741";
  for (let y = height; y < height + 150; y += 6) ctx.fillRect(2, y, width - 4, 1);
  return { image, width, height };
}

/** Rooftops of the walled city: jharoka balconies, water tanks, strings of bulbs. */
function drawWalledCity(w: number): HTMLCanvasElement {
  const roof = 40;
  const [image, ctx] = makeCanvas(w, roof + 150);
  const walls = ["#7a3350", "#5c2850", "#8a4252", "#4a2350"];
  const shutters = ["#2f9a7a", "#3a7fb8", "#c9553f", "#d99a3a"];
  let x = -4;
  const tops: [number, number][] = [];
  for (let i = 0; x < w; i++) {
    const width = 15 + Math.floor(hash(i, 0, 101) * 12);
    const top = 8 + Math.floor(hash(i, 1, 101) * 17);
    ctx.fillStyle = walls[i % 4];
    ctx.fillRect(x, top, width, roof + 150 - top);
    ctx.fillStyle = "rgba(255,190,150,.28)";
    ctx.fillRect(x, top, width, 1);
    ctx.fillRect(x, top, 1, roof + 150);
    for (let y = top + 5; y < roof + 140; y += 13) {
      for (let wx = x + 3; wx < x + width - 5; wx += 8) {
        const lit = hash(wx, y, 102) > 0.45;
        ctx.fillStyle = shutters[(i + y) % 4];
        ctx.fillRect(wx - 1, y, 6, 8);
        ctx.fillStyle = lit ? "#ffcf6b" : "#2a1540";
        ctx.fillRect(wx, y + 1, 4, 6);
        ctx.fillStyle = shutters[(i + y) % 4];
        ctx.fillRect(wx + 2, y + 1, 1, 6);
        ctx.fillStyle = "#2a1540";
        ctx.fillRect(wx - 1, y + 8, 6, 1);
      }
    }
    if (hash(i, 2, 101) > 0.55) {
      ctx.fillStyle = "#3aa7e0";
      ctx.fillRect(x + 3, top - 6, 6, 5);
      ctx.fillStyle = "#24183c";
      ctx.fillRect(x + 3, top - 1, 1, 1);
      ctx.fillRect(x + 8, top - 1, 1, 1);
    } else {
      sprite(ctx, [".h.", "bbb", ".b.", "k.k"], { h: "#b87546", b: ["#fff1dd", "#ffb224", "#17a864"][i % 3], k: "#24183c" }, x + 6, top - 4);
    }
    tops.push([x + width - 2, top]);
    x += width;
  }
  // Bulbs strung from roof to roof.
  for (let i = 0; i < tops.length - 1; i++) {
    const [ax, ay] = tops[i];
    const [bx, by] = tops[i + 1];
    for (let px = ax; px < bx; px++) {
      const t = (px - ax) / (bx - ax);
      const y = Math.round(ay + (by - ay) * t - 5 + Math.sin(t * Math.PI) * 5);
      ctx.fillStyle = px % 3 ? "#24183c" : ["#ffe08a", "#ff7fa3", "#7dffc0"][(px / 3) % 3 | 0];
      ctx.fillRect(px, y, 1, px % 3 ? 1 : 2);
    }
  }
  return image;
}

/** Minar-e-Pakistan: petal base, fluted taper, balconies, steel dome. */
function drawMinar(): { image: HTMLCanvasElement; width: number; height: number } {
  const width = 74;
  const height = 252;
  const [image, ctx] = makeCanvas(width, height);
  const cx = 37;
  const light = hex("#fff4dc");
  const warm = hex("#f3cf9a");
  const mid = hex("#c99a86");
  const dark = hex("#8a5f7c");
  const glow = hex("#3fd98a");
  const glowDim = hex("#1f9d63");
  const gold = hex("#ffc93d");

  const shaft = (y: number) => 5 + ((y - 34) / (196 - 34)) ** 1.5 * 9;
  paint(ctx, width, height, (x, y) => {
    const off = x - cx;
    const a = Math.abs(off);
    const tone = (half: number, flutes: number): RGB => {
      const u = off / Math.max(1, half);
      const flute = Math.sin(u * flutes) * 0.22;
      const v = u + flute + (bayer(x, y) - 0.5) * 0.18;
      return v < -0.35 ? light : v < 0.18 ? warm : v < 0.62 ? mid : dark;
    };
    if (y < 8) return a === 0 ? gold : null;
    if (y < 22) {
      const half = 6 * Math.sqrt(Math.max(0, 1 - ((22 - y) / 14) ** 2));
      return a <= half ? (off < -1 ? light : off < 3 ? gold : hex("#c78a2a")) : null;
    }
    if (y < 34) {
      if (y === 22 || y === 33) return a <= 9 ? light : null;
      return a <= 6 ? (a % 3 === 0 ? warm : glow) : null;
    }
    for (const [at, half] of [
      [58, 11],
      [128, 14],
      [196, 21],
    ]) {
      if (y >= at && y < at + 6) {
        const reach = half - Math.floor((y - at) * 0.7);
        if (a > reach) return null;
        if (y === at) return light;
        return y < at + 3 ? (x % 3 === 0 ? glowDim : glow) : tone(reach, 9);
      }
    }
    if (y < 202) {
      const half = shaft(y);
      if (a > half) return null;
      if (a < 1 && y % 9 < 4 && y > 66) return glowDim;
      return tone(half, 11);
    }
    // Petals curling out to the platform.
    if (y < 232) {
      const t = (y - 202) / 30;
      const half = 15 + t ** 2.2 * 17;
      if (a > half) return null;
      const petal = Math.abs(((off / half) * 3.5 + 10) % 1) - 0.5;
      if (Math.abs(petal) > 0.42 - t * 0.12 && t > 0.25) return t > 0.6 ? hex("#4a2a55") : dark;
      return tone(half, 7);
    }
    const step = Math.floor((y - 232) / 5);
    const half = 31 + step * 2;
    if (a > half) return null;
    if ((y - 232) % 5 === 0) return light;
    return step === 1 && x % 5 < 2 ? glow : tone(half, 3);
  });
  return { image, width, height };
}

export function buildZone(id: ZoneId, w: number, h: number): Zone {
  return id === "k2" ? buildK2(w, h) : buildLahore(w, h);
}
