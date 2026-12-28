import { MAX_DEPTH } from "../config";
import type { ZoneId } from "../zones";
import { drawPilot } from "./pilot";
import { buildZone, GROUND, TRAVEL, type Layer, type Zone } from "./zones";

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  colour: string;
  size: number;
}

interface Glide {
  from: number;
  to: number;
  start: number;
  length: number;
  points: number;
  onLand: () => void;
}

/** Seconds an answer takes to fall. A steady speed, so rare answers build suspense. */
export function fallSeconds(points: number): number {
  return 0.8 + points / 36;
}

const CONFETTI = ["#ffc93d", "#ffffff", "#12b36b", "#e5386d", "#3aa7e0"];

/**
 * The living backdrop. It draws at a low resolution and lets CSS scale the
 * canvas up, which keeps the pixels crisp and cheap on modest phones.
 */
export class Scene {
  private ctx: CanvasRenderingContext2D;
  private zone: Zone | null = null;
  private zoneId: ZoneId = "k2";
  private width = 0;
  private height = 0;
  private depth = 0;
  private glide: Glide | null = null;
  private sparks: Spark[] = [];
  private anchor = 0.5;
  private anchorNow = 0.5;
  private anchorX = 0.5;
  private anchorXNow = 0.5;
  private frame = 0;
  private last = 0;
  private time = 0;
  private wipe = 0;
  private still: boolean;
  private shake = 0;

  constructor(private canvas: HTMLCanvasElement) {
    this.ctx = canvas.getContext("2d", { alpha: false })!;
    this.still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.resize();
    document.addEventListener("visibilitychange", this.wake);
    this.wake();
  }

  destroy(): void {
    cancelAnimationFrame(this.frame);
    document.removeEventListener("visibilitychange", this.wake);
  }

  private wake = (): void => {
    cancelAnimationFrame(this.frame);
    if (document.hidden) return;
    this.last = performance.now();
    this.frame = requestAnimationFrame(this.tick);
  };

  resize(): void {
    const cssWidth = this.canvas.clientWidth || window.innerWidth;
    const cssHeight = this.canvas.clientHeight || window.innerHeight;
    const scale = cssWidth < 700 ? 3 : cssWidth < 1800 ? 4 : 5;
    const width = Math.ceil(cssWidth / scale);
    const height = Math.ceil(cssHeight / scale);
    if (width === this.width && height === this.height) return;
    this.width = width;
    this.height = height;
    this.canvas.width = width;
    this.canvas.height = height;
    this.ctx.imageSmoothingEnabled = false;
    this.zone = buildZone(this.zoneId, width, height);
    this.draw();
  }

  setZone(id: ZoneId): void {
    if (id === this.zoneId && this.zone) return;
    this.zoneId = id;
    this.wipe = this.still ? 0 : 1;
    this.zone = buildZone(id, this.width, this.height);
    this.draw();
  }

  /** Where the pilot hangs, as fractions of the screen. */
  setAnchor(x: number, y: number): void {
    this.anchorX = x;
    this.anchor = y;
    if (this.still) {
      this.anchorXNow = x;
      this.anchorNow = y;
      this.draw();
    }
  }

  /** Jumps straight to a depth, without an animation. */
  place(depth: number): void {
    this.glide = null;
    this.depth = this.wrap(depth);
    this.draw();
  }

  /** Glides down to a depth in metres. Endless flights loop past 7,000 m. */
  descend(from: number, to: number, points: number, onLand: () => void): void {
    const loops = Math.floor(from / MAX_DEPTH) !== Math.floor(to / MAX_DEPTH) && to % MAX_DEPTH !== 0;
    if (this.still) {
      this.place(to);
      onLand();
      return;
    }
    if (points === 0) {
      this.shake = 1;
      onLand();
      return;
    }
    if (loops) this.wipe = 1;
    const start = loops ? 0 : this.wrap(from);
    this.depth = start;
    this.glide = { from: start, to: this.wrap(to), start: this.time, length: fallSeconds(points), points, onLand };
  }

  /** Ends the glide now. */
  skip(): void {
    if (this.glide) this.glide.start = this.time - this.glide.length;
  }

  /** How much of the current glide is done, 0 to 1. */
  progress = (): number => {
    if (!this.glide) return 1;
    const t = Math.min(1, (this.time - this.glide.start) / this.glide.length);
    return t - (Math.sin(t * Math.PI * 2) / (Math.PI * 2)) * 0.6;
  };

  private wrap(depth: number): number {
    return depth > MAX_DEPTH ? depth % MAX_DEPTH : depth;
  }

  private burst(points: number): void {
    const count = points >= 100 ? 90 : points >= 85 ? 44 : points >= 60 ? 24 : 0;
    const colours = points >= 100 ? CONFETTI : points >= 85 ? ["#ffffff", "#c9d8ff", "#8fb1e2"] : ["#6fe0e6", "#ffffff"];
    const cx = this.width * this.anchorXNow;
    const cy = this.height * this.anchorNow;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const force = 14 + Math.random() * (points >= 100 ? 74 : 44);
      const life = 1.1 + Math.random() * 1.6;
      this.sparks.push({
        x: cx,
        y: cy - 12,
        vx: Math.cos(angle) * force,
        vy: Math.sin(angle) * force - 26,
        life,
        max: life,
        colour: colours[i % colours.length],
        size: Math.random() > 0.6 ? 2 : 1,
      });
    }
  }

  private tick = (now: number): void => {
    const step = Math.min(0.05, (now - this.last) / 1000);
    this.last = now;
    if (!this.still) {
      this.time += step;
      this.update(step);
      this.draw();
    }
    this.frame = requestAnimationFrame(this.tick);
  };

  private speed(): number {
    if (!this.glide) return 0;
    const t = (this.time - this.glide.start) / this.glide.length;
    return Math.sin(Math.min(1, Math.max(0, t)) * Math.PI) * Math.min(1, 0.35 + this.glide.points / 110);
  }

  private update(step: number): void {
    this.anchorNow += (this.anchor - this.anchorNow) * Math.min(1, step * 5);
    this.anchorXNow += (this.anchorX - this.anchorXNow) * Math.min(1, step * 5);
    this.wipe = Math.max(0, this.wipe - step * 1.6);
    this.shake = Math.max(0, this.shake - step * 2);

    if (this.glide) {
      const t = Math.min(1, (this.time - this.glide.start) / this.glide.length);
      const eased = this.progress();
      this.depth = this.glide.from + (this.glide.to - this.glide.from) * eased;
      const cx = this.width * this.anchorXNow;
      const cy = this.height * this.anchorNow;
      const speed = this.speed();
      if (Math.random() < speed * 0.9) {
        this.sparks.push({
          x: cx + (Math.random() - 0.5) * 74,
          y: cy + 10 + Math.random() * 50,
          vx: 0,
          vy: -90 - speed * 130,
          life: 0.5,
          max: 0.5,
          colour: "trail",
          size: 5 + Math.random() * 9 * speed,
        });
      }
      if (t >= 1) {
        const { points, onLand } = this.glide;
        this.glide = null;
        this.burst(points);
        onLand();
      }
    }

    for (const spark of this.sparks) {
      spark.x += spark.vx * step;
      spark.y += spark.vy * step;
      if (spark.colour !== "trail") {
        spark.vy += 52 * step;
        spark.vx *= 1 - 0.9 * step;
      }
      spark.life -= step;
    }
    this.sparks = this.sparks.filter((spark) => spark.life > 0);
  }

  private drawLayer(layer: Layer, camera: number): void {
    const { image, speed, drift = 0 } = layer;
    const y = Math.round(layer.y - camera * speed);
    if (y > this.height || y + image.height < 0) return;
    let x = layer.x;
    if (drift) {
      const span = this.width + image.width;
      x = ((((x + image.width + this.time * drift) % span) + span) % span) - image.width;
    }
    this.ctx.drawImage(image, Math.round(x), y);
  }

  private draw(): void {
    const { ctx, zone, width: w, height: h } = this;
    if (!zone) return;
    const camera = (this.depth / MAX_DEPTH) * TRAVEL;
    ctx.drawImage(zone.sky, 0, -Math.round(camera * zone.skySpeed));
    for (const layer of zone.back) this.drawLayer(layer, camera);
    this.drawSpecks(camera);

    const speed = this.speed();
    const sway = this.glide ? Math.sin((this.time - this.glide.start) * 2.6) : 0;
    const bank = sway * speed + Math.sin(this.time * 0.7) * 0.16 + Math.sin(this.time * 34) * this.shake * 0.25;
    const x = w * this.anchorXNow + Math.sin(this.time * 0.7) * 4 + sway * speed * w * 0.1;
    const hover = h * this.anchorNow + Math.sin(this.time * 1.3) * 2 + speed * 5;
    // The last stretch brings the pilot's boots down to the ground.
    const near = Math.min(1, Math.max(0, (this.depth - 6_200) / 800)) ** 2;
    const y = Math.round(hover + (h * GROUND - 11 - hover) * near);

    for (const spark of this.sparks) {
      if (spark.colour !== "trail") continue;
      ctx.fillStyle = `rgba(255,255,255,${(0.75 * spark.life) / spark.max})`;
      ctx.fillRect(Math.round(spark.x), Math.round(spark.y), 1, Math.round(spark.size));
    }
    drawPilot(ctx, { x, y, time: this.time, bank, speed });
    for (const layer of zone.front) this.drawLayer(layer, camera);
    for (const spark of this.sparks) {
      if (spark.colour === "trail" || (spark.life < 0.5 && Math.floor(spark.life * 16) % 2 === 0)) continue;
      ctx.fillStyle = spark.colour;
      ctx.fillRect(Math.round(spark.x), Math.round(spark.y), spark.size, spark.size);
    }
    if (this.wipe > 0) {
      ctx.fillStyle = `rgba(247,243,227,${this.wipe})`;
      ctx.fillRect(0, 0, w, h);
    }
  }

  private drawSpecks(camera: number): void {
    const { ctx, width: w, height: h, time } = this;
    const snow = this.zone!.specks === "snow";
    const count = Math.round((w * h) / (snow ? 1500 : 2600));
    for (let i = 0; i < count; i++) {
      const seedX = (i * 73.13) % w;
      const seedY = (i * 131.7) % h;
      if (snow) {
        const fall = 9 + (i % 5) * 4;
        const x = (seedX + Math.sin(time * 0.6 + i) * 7 + time * 5) % w;
        const y = (((seedY + time * fall - camera * 0.9) % h) + h) % h;
        ctx.fillStyle = i % 3 ? "rgba(255,255,255,.75)" : "#ffffff";
        ctx.fillRect(Math.round(x), Math.round(y), 1, 1);
      } else if (camera > TRAVEL * 0.55) {
        const x = seedX + Math.sin(time * 0.5 + i * 2) * 9;
        const y = (((seedY - time * 3 - camera * 0.95) % h) + h) % h;
        if (Math.sin(time * 2 + i * 1.7) > 0) {
          ctx.fillStyle = "#ffe08a";
          ctx.fillRect(Math.round(x), Math.round(y), 1, 1);
        }
      }
    }
  }
}
