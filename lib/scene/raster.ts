/** Small helpers for painting pixel art into off-screen layers. */
export type RGB = readonly [number, number, number];

export function hex(value: string): RGB {
  const n = parseInt(value.slice(1), 16);
  return [n >> 16, (n >> 8) & 255, n & 255];
}

export function makeCanvas(width: number, height: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(width));
  canvas.height = Math.max(1, Math.round(height));
  const ctx = canvas.getContext("2d")!;
  ctx.imageSmoothingEnabled = false;
  return [canvas, ctx];
}

/** Repeatable noise in 0..1 for a grid point. */
export function hash(x: number, y: number, seed = 0): number {
  let n = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(seed | 0, 1274126177);
  n = Math.imul(n ^ (n >>> 13), 1103515245);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

/** Smooth noise in 0..1. */
export function noise(x: number, y: number, seed = 0): number {
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const fx = x - x0;
  const fy = y - y0;
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);
  const top = hash(x0, y0, seed) * (1 - sx) + hash(x0 + 1, y0, seed) * sx;
  const bottom = hash(x0, y0 + 1, seed) * (1 - sx) + hash(x0 + 1, y0 + 1, seed) * sx;
  return top * (1 - sy) + bottom * sy;
}

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

/** Ordered-dither threshold in 0..1, which gives gradients a retro grain. */
export function bayer(x: number, y: number): number {
  return (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16;
}

/** Paints every pixel from a function that returns a colour, or null for clear. */
export function paint(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  colour: (x: number, y: number) => RGB | null,
): void {
  const image = ctx.createImageData(width, height);
  const data = image.data;
  let i = 0;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++, i += 4) {
      const c = colour(x, y);
      if (!c) continue;
      data[i] = c[0];
      data[i + 1] = c[1];
      data[i + 2] = c[2];
      data[i + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
}

/** A dithered gradient through evenly spaced colours, quantised into bands. */
export function gradient(stops: RGB[], bandsPerStop = 5): (t: number, x: number, y: number) => RGB {
  const steps: RGB[] = [];
  for (let s = 0; s < stops.length - 1; s++) {
    for (let b = 0; b < bandsPerStop; b++) {
      const t = b / bandsPerStop;
      const mix = (k: 0 | 1 | 2) => Math.round(stops[s][k] + (stops[s + 1][k] - stops[s][k]) * t);
      steps.push([mix(0), mix(1), mix(2)]);
    }
  }
  steps.push(stops[stops.length - 1]);
  return (t, x, y) => {
    const at = Math.min(0.9999, Math.max(0, t)) * (steps.length - 1);
    const low = Math.floor(at);
    return steps[at - low > bayer(x, y) ? low + 1 : low];
  };
}

/** Draws a sprite written as rows of palette letters; "." is clear. */
export function sprite(
  ctx: CanvasRenderingContext2D,
  rows: string[],
  palette: Record<string, string>,
  x: number,
  y: number,
  lean = 0,
): void {
  rows.forEach((row, dy) => {
    const shift = Math.round(lean * (dy - rows.length / 2));
    for (let dx = 0; dx < row.length; dx++) {
      const colour = palette[row[dx]];
      if (!colour) continue;
      ctx.fillStyle = colour;
      ctx.fillRect(Math.round(x) + dx + shift, Math.round(y) + dy, 1, 1);
    }
  });
}

export function line(ctx: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number): void {
  let x = Math.round(x0);
  let y = Math.round(y0);
  const ex = Math.round(x1);
  const ey = Math.round(y1);
  const dx = Math.abs(ex - x);
  const dy = -Math.abs(ey - y);
  const sx = x < ex ? 1 : -1;
  const sy = y < ey ? 1 : -1;
  let err = dx + dy;
  for (let guard = 0; guard < 2000; guard++) {
    ctx.fillRect(x, y, 1, 1);
    if (x === ex && y === ey) return;
    const twice = 2 * err;
    if (twice >= dy) {
      err += dy;
      x += sx;
    }
    if (twice <= dx) {
      err += dx;
      y += sy;
    }
  }
}

/** A puffy pixel cloud on its own canvas. */
export function cloud(width: number, height: number, seed: number, light: string, mid: string, dark: string): HTMLCanvasElement {
  const [canvas, ctx] = makeCanvas(width, height);
  const colours = [hex(light), hex(mid), hex(dark)];
  const puffs = Array.from({ length: 7 }, (_, i) => ({
    x: width * (0.16 + 0.68 * ((i + 0.4 * hash(i, 1, seed)) / 6.4)),
    y: height * (0.72 - 0.3 * Math.sin((i / 6) * Math.PI) * (0.6 + 0.6 * hash(i, 2, seed))),
    r: height * (0.24 + 0.2 * hash(i, 3, seed)),
  }));
  paint(ctx, canvas.width, canvas.height, (x, y) => {
    if (y > height * 0.88 - (bayer(x, 0) > 0.7 ? 1 : 0)) return null;
    let depth = 0;
    let rise = 1;
    for (const puff of puffs) {
      const d = Math.hypot((x - puff.x) * 0.8, y - puff.y) / puff.r;
      if (d < 1) {
        depth = Math.max(depth, 1 - d);
        rise = Math.min(rise, (y - puff.y) / puff.r);
      }
    }
    if (depth === 0) return null;
    const shade = rise * 0.7 + (y / height) * 0.75 + (bayer(x, y) - 0.5) * 0.22;
    return shade < 0.12 ? colours[0] : shade < 0.68 ? colours[1] : colours[2];
  });
  return canvas;
}
