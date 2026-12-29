import type { Drift, Fluff } from "./drift";
import { line, sprite } from "./raster";

const BODY = [
  "...ggggg...",
  "..gwwgggd..",
  "..vVVVvvd..",
  "..bfkfkfb..",
  "..bfffffb..",
  "...fbbbf...",
  "f.sshsshs.f",
  "assshssshsa",
  ".sshhhhhss.",
  "..sshsshs..",
  "..sssssss..",
  "..pppoppp..",
  "..ppp.ppp..",
  "..pp...pp..",
  "..pp...pp..",
  "..kk...kk..",
  "..kkk..kkk.",
];
const PALETTE: Record<string, string> = {
  g: "#12b36b",
  w: "#ffffff",
  d: "#0a7a49",
  v: "#ffb224",
  V: "#fff0b0",
  // Brown skin, black hair and a proper moustache.
  f: "#b87546",
  b: "#1d1210",
  s: "#f7f1df",
  a: "#e9dfc4",
  h: "#e5386d",
  o: "#ffb224",
  p: "#1d4f8c",
  k: "#2a2145",
};

/** Rows from the pose down to the soles of the boots. */
export const BOOTS = BODY.length;

const HALF = 25;

export interface PilotPose {
  x: number;
  y: number;
  time: number;
  /** -1..1, leaning into a turn. */
  bank: number;
  /** 0..1, how fast we are dropping. */
  speed: number;
}

/** Columns across the canopy. */
export const CANOPY = HALF * 2 + 1;

/** Where the canopy is right now, so snow can land on it. `top` takes a column from 0. */
export function canopyAt({ x, y, time, bank, speed }: PilotPose): { left: number; top: (column: number) => number } {
  const flutter = 0.7 + speed * 1.5;
  const canopyY = Math.round(y - 33 - speed * 2);
  return {
    left: Math.round(x + bank * 7 - HALF),
    top: (column) => {
      const i = column - HALF;
      const u = i / HALF;
      const wave = Math.sin(time * (3 + speed * 6) - Math.abs(i) * 0.35) * flutter * (0.35 + Math.abs(u) * 0.8);
      return canopyY - Math.round((1 - u * u) * 15 - wave * 0.6 - u * bank * 5);
    },
  };
}

/** The canopy wears the flag's colours, the same on both sides so it hangs level. */
export function drawPilot(ctx: CanvasRenderingContext2D, pose: PilotPose, drift: Drift, fluff: Fluff): void {
  const { x, y, time, bank, speed } = pose;
  const canopy = canopyAt(pose);
  const canopyX = canopy.left + HALF;
  const bodyX = Math.round(x - 5 - bank * 3);

  const columnY = (i: number) => canopy.top(i + HALF);

  // Suspension lines go behind everything.
  ctx.fillStyle = "rgba(255,255,255,.62)";
  for (const i of [-22, -13, -5, 5, 13, 22]) {
    line(ctx, canopyX + i, columnY(i) + 9, bodyX + (i < 0 ? 2 : 8), y + 6);
  }

  for (let i = -HALF; i <= HALF; i++) {
    const u = i / HALF;
    const top = columnY(i);
    const thick = Math.max(2, Math.round(4 + Math.sqrt(1 - u * u) * 9));
    const scallop = Math.round(Math.abs(Math.sin(((i + HALF) / 10) * Math.PI)) * 2);
    const white = Math.abs(i) > HALF * 0.6;
    const seam = (i + HALF) % 10 === 0;
    const px = Math.round(canopyX + i);
    const height = thick + scallop;
    for (let row = 0; row < height; row++) {
      const t = row / height;
      let colour: string;
      if (row === height - 1) colour = "#ffb224";
      else if (white) colour = seam ? "#c9d6d2" : t < 0.3 ? "#ffffff" : t < 0.7 ? "#f1f5ee" : "#d3dfda";
      else colour = seam ? "#067245" : t < 0.18 ? "#3fdc94" : t < 0.62 ? "#10a862" : "#0a8850";
      ctx.fillStyle = colour;
      ctx.fillRect(px, top + row, 1, 1);
    }
  }
  drift.draw(ctx, canopy.left, canopy.top, fluff);
  // Crescent and star.
  const mark = ["..##...#.", ".##...###", "##.....#.", "##.......", "##.....#.", ".##..##..", "..###...."];
  mark.forEach((row, dy) => {
    for (let dx = 0; dx < row.length; dx++) {
      if (row[dx] !== "#") continue;
      const i = dx - 4;
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(Math.round(canopyX + i), columnY(i) + 3 + dy, 1, 1);
    }
  });

  const kick = Math.sin(time * 2.2) * 0.05 * (1 + speed * 2);
  sprite(ctx, BODY, PALETTE, bodyX, y, bank * -0.12 + kick);

  // Flag on a pole in the right hand.
  const poleX = bodyX + 12;
  const poleTop = y - 9;
  ctx.fillStyle = "#ffe08a";
  ctx.fillRect(poleX, poleTop, 1, 18);
  for (let i = 0; i < 15; i++) {
    const wave = Math.round(Math.sin(time * (5 + speed * 5) - i * 0.55) * (i / 15) * (1.6 + speed));
    const lift = Math.round((-i * speed * 5) / 15);
    for (let row = 0; row < 9; row++) {
      const shade = Math.cos(time * (5 + speed * 5) - i * 0.55) > 0.3;
      let colour = i < 4 ? (shade ? "#ffffff" : "#dfe8e2") : shade ? "#10a862" : "#0a8850";
      if ((i === 7 && row > 2 && row < 6) || (i === 8 && (row === 2 || row === 6)) || (i === 9 && row === 6) || (i === 10 && row === 3)) {
        colour = "#ffffff";
      }
      ctx.fillStyle = colour;
      ctx.fillRect(poleX + 1 + i, poleTop + row + wave + lift, 1, 1);
    }
  }
}
