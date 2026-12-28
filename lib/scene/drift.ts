import { hash } from "./raster";

/** What falls from the sky and settles: snow over K2, rose and marigold petals over Lahore. */
export interface Fluff {
  /** Pixels per flake; smaller is thicker. */
  spacing: number;
  /** Colour of one settled pixel, `up` pixels above the surface, in a pile this high. */
  settled: (column: number, up: number, height: number) => string;
  falling: string[];
  /** How much one flake adds. */
  lump: number;
}

export const SNOW: Fluff = {
  spacing: 800,
  settled: (_, up, height) => (up >= height - 1 ? "#ffffff" : up === 0 ? "#b9cff0" : "#e9f2ff"),
  falling: ["#ffffff", "rgba(255,255,255,.75)", "rgba(255,255,255,.75)"],
  lump: 4.5,
};

const PETAL = ["#e5386d", "#ff7fa3", "#ffb224", "#c42458", "#ff9a3d"];
export const PETALS: Fluff = {
  spacing: 2_000,
  settled: (column, up) => PETAL[Math.floor(hash(column >> 1, up, 91) * PETAL.length)],
  falling: PETAL,
  lump: 5,
};

/**
 * A pile along a surface, one height per pixel column. It slides from high to
 * low like real snow, and spills over the ends.
 */
export class Drift {
  readonly heights: Float32Array;

  constructor(
    readonly length: number,
    private limit: number,
    dusting = 0,
    /** Evens itself out, so a canopy is never heavier on one side. */
    private even = false,
  ) {
    this.heights = Float32Array.from({ length }, (_, i) => dusting * (0.6 + 0.8 * hash(Math.abs(i - (length >> 1)) >> 2, 3, length)));
  }

  add(column: number, amount: number): void {
    for (let d = -1; d <= 1; d++) {
      const at = column + d;
      if (at < 0 || at >= this.length) continue;
      this.heights[at] = Math.min(this.limit, this.heights[at] + amount * (d === 0 ? 0.4 : 0.3));
    }
  }

  /** Lets steep steps slump. `top` is the bare surface; bigger is lower. */
  settle(top: (column: number) => number): void {
    const { heights, length } = this;
    for (let i = 0; i < length; i++) {
      for (const next of [i - 1, i + 1]) {
        if (next < 0 || next >= length) continue;
        const drop = top(next) - heights[next] - (top(i) - heights[i]);
        if (drop > 1.4 && heights[i] > 0) {
          const move = Math.min(heights[i], (drop - 1.4) * 0.25);
          heights[i] -= move;
          heights[next] = Math.min(this.limit, heights[next] + move);
        }
      }
    }
    if (this.even) {
      for (let i = 0; i < length >> 1; i++) {
        const twin = length - 1 - i;
        const shift = (heights[twin] - heights[i]) * 0.04;
        heights[i] += shift;
        heights[twin] -= shift;
      }
    }
    heights[0] *= 0.99;
    heights[length - 1] *= 0.99;
  }

  /** Clears columns around a point and returns how much came off. */
  sweep(column: number, reach: number): number {
    let taken = 0;
    for (let i = Math.max(0, Math.ceil(column - reach)); i <= Math.min(this.length - 1, column + reach); i++) {
      taken += this.heights[i];
      this.heights[i] = 0;
    }
    return taken;
  }

  draw(ctx: CanvasRenderingContext2D, x: number, top: (column: number) => number, fluff: Fluff): void {
    for (let i = 0; i < this.length; i++) {
      const height = Math.round(this.heights[i]);
      const base = Math.round(top(i));
      for (let up = 0; up < height; up++) {
        ctx.fillStyle = fluff.settled(i, up, height);
        ctx.fillRect(Math.round(x) + i, base - 1 - up, 1, 1);
      }
    }
  }
}
