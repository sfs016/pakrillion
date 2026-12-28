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
}

export interface Zone {
  sky: HTMLCanvasElement;
  skySpeed: number;
  back: Layer[];
  front: Layer[];
  /** Colour of ambient specks: snow, or fireflies. */
  specks: "snow" | "fireflies";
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
  const wide = w / 130;

  // K2 itself: a steep pyramid, sunlit on the left and blue in the shade.
  const speed = 0.34;
  const peakTop = Math.round(h * 0.6);
  const massH = Math.ceil(ground - peakTop + TRAVEL * speed + 24);
  const [mountain, m] = makeCanvas(w, massH);
  const apex = w * (w > 220 ? 0.66 : 0.7);
  const sun = hex("#fff3d9");
  const snow = hex("#e3eefc");
  const blue = hex("#8fb1e2");
  const deep = hex("#5a7dbd");
  const rockLit = hex("#7f6f86");
  const rock = hex("#56506f");
  const rockDark = hex("#37375a");
  const slopeL = 0.62 + 0.24 * wide;
  const slopeR = 0.5 + 0.2 * wide;
  paint(m, w, massH, (x, y) => {
    const jag = (noise(y / 9, 1, 4) - 0.5) * 12 + (noise(y / 3, 2, 4) - 0.5) * 4;
    const shoulder = y > 46 ? Math.min(22, (y - 46) * 0.9) : 0;
    const left = apex - y * slopeL - jag * Math.min(1, y / 20) - shoulder * 0.7;
    const right = apex + y * slopeR + jag * Math.min(1, y / 20) + shoulder;
    if (x < left || x > right) return null;
    const crest = apex + (noise(y / 22, 5, 2) - 0.5) * (8 + y * 0.32) + y * 0.06;
    const lit = x < crest + (noise(x / 7, y / 7, 8) - 0.5) * 12;
    const streak = noise((x + y * (lit ? 0.7 : -0.7)) / 5, y / 17, 3);
    const bands = noise(x / 24, (y + x * 0.25) / 7, 6);
    const rocky = streak * 0.62 + bands * 0.5 + Math.min(0.14, y / 1600) + (bayer(x, y) - 0.5) * 0.07;
    if (rocky > 0.72) return lit ? rock : rockDark;
    if (rocky > 0.655) return lit ? rockLit : rock;
    if (lit) return streak < 0.42 || y < 14 ? sun : snow;
    return streak < 0.46 ? blue : deep;
  });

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
    sprite(c, climber, { h: "#f2c79b", b: ["#e5386d", "#ffb224", "#17a864", "#3aa7e0", "#f0573d"][i], k: "#2a2440" }, px, Math.round(groundTop(px)) - 1);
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
  const sea: Layer = { image: cloudSea(w, 150, ["#ffffff", "#dfeafb", "#b9ccf0"]), x: 0, y: h * 0.84, speed: 0.62 };

  return {
    sky: skyLayer(w, h, 0.12, ["#1b2f73", "#2f5fb0", "#5c9fd9", "#a8d6ea", "#ffe9c4", "#ffcfa3"], 0.006),
    skySpeed: 0.12,
    back: [
      { image: far, x: 0, y: h * 0.72, speed: 0.12 },
      { image: near, x: 0, y: grounded(ground + 40, 150, 0.22), speed: 0.22 },
      { image: mountain, x: 0, y: peakTop, speed },
      sea,
      ...clouds.slice(0, 4),
      { image: camp, x: 0, y: ground - 52 + TRAVEL, speed: 1 },
    ],
    front: [...cliffs, ...clouds.slice(4)],
    specks: "snow",
  };
}

/** The bank of cloud that each landmark pokes out of on the title screen. */
function cloudSea(w: number, h: number, colours: string[]): HTMLCanvasElement {
  const [canvas, ctx] = makeCanvas(w, h);
  const [top, mid, low] = colours.map(hex);
  const edge = (x: number) => 9 + Math.abs(Math.sin(x / 11 + 1)) * -6 + Math.abs(Math.sin(x / 6.3)) * -3 + noise(x / 20, 0, 77) * 12;
  paint(ctx, w, h, (x, y) => {
    const e = edge(x);
    if (y < e) return null;
    const fade = (y - h * 0.6) / (h * 0.4);
    if (fade > bayer(x, y)) return null;
    const t = (y - e) / 26 + (noise(x / 9, y / 4, 78) - 0.5) * 0.7;
    return t < 0.18 ? top : t < 0.62 ? mid : low;
  });
  return canvas;
}

function buildLahore(w: number, h: number): Zone {
  const ground = Math.round(h * GROUND);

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

  // Badshahi Mosque.
  const mw = 104;
  const mh = 70;
  const [mosque, mq] = makeCanvas(mw, mh);
  const wall = "#a8443f";
  const wallDark = "#7a2d38";
  const marble = "#fff1dd";
  const marbleDark = "#d5b9b4";
  const dome = (cx: number, base: number, r: number) => {
    for (let y = 0; y < r * 1.7; y++) {
      const t = y / (r * 1.7);
      const half = Math.round(r * Math.sin(Math.min(1, t * 1.25) * 1.9) * (t < 0.2 ? 0.75 : 1));
      mq.fillStyle = marble;
      mq.fillRect(cx - half, base - Math.round(r * 1.7) + y, half * 2 + 1, 1);
      mq.fillStyle = marbleDark;
      mq.fillRect(cx + Math.round(half * 0.4), base - Math.round(r * 1.7) + y, Math.ceil(half * 0.6) + 1, 1);
    }
    mq.fillStyle = "#ffc93d";
    mq.fillRect(cx, base - Math.round(r * 1.7) - 5, 1, 5);
  };
  mq.fillStyle = wall;
  mq.fillRect(12, 40, mw - 24, 30);
  mq.fillStyle = wallDark;
  mq.fillRect(12, 40, mw - 24, 2);
  dome(30, 40, 9);
  dome(74, 40, 9);
  dome(52, 38, 13);
  mq.fillStyle = wall;
  mq.fillRect(40, 34, 24, 36);
  mq.fillStyle = marble;
  mq.fillRect(40, 34, 24, 1);
  const arch = (x: number, y: number, aw: number, ah: number) => {
    mq.fillStyle = "#3a1530";
    mq.fillRect(x, y + 2, aw, ah - 2);
    mq.fillRect(x + 1, y + 1, aw - 2, 1);
    mq.fillStyle = "#ffb84a";
    mq.fillRect(x + 1, y + ah - 5, aw - 2, 5);
  };
  arch(47, 42, 11, 28);
  for (const ax of [16, 24, 32, 67, 75, 83]) arch(ax, 50, 6, 20);
  for (const tx of [4, mw - 11]) {
    mq.fillStyle = wall;
    mq.fillRect(tx, 14, 7, 56);
    mq.fillStyle = wallDark;
    mq.fillRect(tx + 5, 14, 2, 56);
    mq.fillStyle = marble;
    for (const ry of [14, 30, 48]) mq.fillRect(tx - 1, ry, 9, 2);
    mq.fillRect(tx + 1, 8, 5, 6);
    mq.fillRect(tx + 2, 6, 3, 2);
    mq.fillStyle = "#ffc93d";
    mq.fillRect(tx + 3, 2, 1, 4);
  }

  const { image: minar, width: minarW, height: minarH } = drawMinar();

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
    sprite(p, person, { h: "#d9a06f", b: ["#fff1dd", "#e5386d", "#ffb224", "#3aa7e0", "#17a864"][i % 5], k: "#24183c" }, px, 27 + Math.round(hash(i, 1, 62) * 14));
  }

  // Basant kites.
  const kites: Layer[] = [];
  const kiteColours = ["#e5386d", "#ffb224", "#17a864", "#3aa7e0", "#ff7a3d", "#b56cff"];
  for (let i = 0; i < 16; i++) {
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
    const at = 90 + i * 42;
    kites.push({ image: canvas, x: hash(i, 2, 71) * (w - 16), y: at * sp + h * 0.6, speed: sp, drift: hash(i, 3, 71) > 0.5 ? 2.2 : -1.8 });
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

  // The tower's tip shows from the start, and its base lands with the pilot.
  const minarX = Math.round(w * (w > 220 ? 0.6 : 0.8) - minarW / 2);
  const minarStart = h * (w > 220 ? 0.62 : 0.6);
  const minarSpeed = (minarStart - (ground + 4 - minarH)) / TRAVEL;
  const sea: Layer = { image: cloudSea(w, 150, ["#ffc3bd", "#b06db0", "#5f3d90"]), x: 0, y: h * 0.86, speed: 0.6 };
  return {
    sky: skyLayer(w, h, 0.14, ["#0d0a30", "#1e1452", "#47217a", "#8c3486", "#e0605f", "#ffae5c"], 0.011),
    skySpeed: 0.14,
    back: [
      { image: moon, x: w > 220 ? w * 0.5 : w * 0.1, y: h * (w > 220 ? 0.14 : 0.36), speed: 0.1 },
      { image: city, x: 0, y: grounded(ground + 2, cityH, 0.12), speed: 0.12 },
      { image: mosque, x: w > 220 ? w * 0.1 : -26, y: grounded(ground + 2, mh, 0.16), speed: 0.16 },
      { image: minar, x: minarX, y: minarStart, speed: minarSpeed },
      sea,
      ...clouds.slice(0, 3),
      { image: park, x: 0, y: ground - 22 + TRAVEL, speed: 1 },
      ...kites.filter((_, i) => i % 3 !== 0),
    ],
    front: [...clouds.slice(3), ...kites.filter((_, i) => i % 3 === 0)],
    specks: "fireflies",
  };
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
