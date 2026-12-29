import { MAX_DEPTH } from "../config";
import type { ZoneId } from "../zones";
import { Drift, PETALS, SNOW, type Fluff } from "./drift";
import { TIERS } from "../tiers";
import { BOOTS, CANOPY, canopyAt, drawPilot, type PilotPose } from "./pilot";
import { hash } from "./raster";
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

interface Flake {
  x: number;
  y: number;
  fall: number;
  phase: number;
}

/** A surface that catches snow: the canopy, or the top edge of a button or card. */
interface Ledge {
  drift: Drift;
  left: number;
  top: (column: number) => number;
}

/** Snow gathered up by a finger or a mouse. */
interface Ball {
  ledge: Ledge | null;
  x: number;
  y: number;
  vx: number;
  vy: number;
  snow: number;
  held: boolean;
}

interface CutKite {
  layer: Layer;
  x: number;
  y: number;
  at: number;
}

interface Glide {
  /** Metres of scenery. */
  from: number;
  to: number;
  /** Where on the screen the pilot starts, as a fraction. */
  above: number;
  start: number;
  length: number;
  /** Where the pilot hung before the updraught that starts every drop. */
  below: number;
  points: number;
  onLand: () => void;
}

/** Rows from the top of the canopy, snow included, to the boots. */
const PILOT = 72;
/** Seconds of updraught that carry the pilot from the question to the top of the ladder. */
const LIFT = 0.45;
/** Out of sight above the screen. */
const ABOVE = -24;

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
  /** The points whose rung the pilot stands on, or null when hanging free. */
  private perched: number | null = null;
  private titled = true;
  /** The row a sign centres on, when the page wants it level with something. */
  private signRow: number | null = null;
  /** Rows the scenery is lowered by, or raised by if negative, to keep the landmark in the open. */
  private pan = 0;
  private panNow = 0;
  /** The part of the canvas that toolbars leave in sight, in CSS pixels. */
  private seen = Infinity;
  private anchorX = 0.5;
  private anchorXNow = 0.5;
  private frame = 0;
  private last = 0;
  private time = 0;
  private wipe = 0;
  private reduced: boolean;
  private calm = false;
  private flakes: Flake[] = [];
  private canopy = new Drift(CANOPY, 9, 2.2, true);
  private pose: PilotPose = { x: 0, y: 0, time: 0, bank: 0, speed: 0 };
  private edges = new Map<Element, Ledge>();
  private lookAt = 0;
  private ball: Ball | null = null;
  private hand: { x: number; y: number; moved: number } | null = null;
  private cut: CutKite | null = null;
  private shake = 0;

  constructor(private canvas: HTMLCanvasElement) {
    this.ctx = canvas.getContext("2d", { alpha: false })!;
    this.reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.resize();
    document.addEventListener("visibilitychange", this.wake);
    window.addEventListener("pointermove", this.touch, { passive: true });
    window.addEventListener("pointerdown", this.press, { passive: true });
    window.addEventListener("pointerup", this.release, { passive: true });
    window.addEventListener("pointercancel", this.release, { passive: true });
    this.wake();
  }

  destroy(): void {
    cancelAnimationFrame(this.frame);
    document.removeEventListener("visibilitychange", this.wake);
    window.removeEventListener("pointermove", this.touch);
    window.removeEventListener("pointerdown", this.press);
    window.removeEventListener("pointerup", this.release);
    window.removeEventListener("pointercancel", this.release);
    document.documentElement.style.cursor = "";
  }

  private wake = (): void => {
    cancelAnimationFrame(this.frame);
    if (document.hidden) return;
    this.last = performance.now();
    this.frame = requestAnimationFrame(this.tick);
  };

  get still(): boolean {
    return this.reduced || this.calm;
  }

  /** The player's own switch for a motionless backdrop. */
  setCalm(calm: boolean): void {
    this.calm = calm;
    this.draw();
  }

  private get fluff(): Fluff {
    return this.zoneId === "k2" ? SNOW : PETALS;
  }

  private ledges(): Ledge[] {
    const { left, top } = canopyAt(this.pose);
    return [{ drift: this.canopy, left, top }, ...this.edges.values()];
  }

  /** Finds the buttons and cards that catch snow, a few times a second. */
  private findEdges(): void {
    const scale = this.width / (this.canvas.clientWidth || 1);
    const seen = new Set<Element>();
    for (const element of document.querySelectorAll("[data-ledge]")) {
      const box = element.getBoundingClientRect();
      const length = Math.round(box.width * scale) + 2;
      if (length < 10) continue;
      seen.add(element);
      const old = this.edges.get(element);
      const drift = old?.drift.length === length ? old.drift : new Drift(length, 5, 1);
      // The pixel border is drawn outside the box.
      const y = Math.round((box.top - 4) * scale) + 1;
      this.edges.set(element, { drift, left: Math.round(box.left * scale) - 1, top: () => y });
    }
    for (const element of this.edges.keys()) if (!seen.has(element)) this.edges.delete(element);
  }

  private point(event: PointerEvent): { x: number; y: number } {
    return {
      x: (event.clientX / (this.canvas.clientWidth || 1)) * this.width,
      y: (event.clientY / (this.canvas.clientHeight || 1)) * this.height,
    };
  }

  /** The surface under a point, with a finger's width of slack. */
  private ledgeAt(x: number, y: number): Ledge | null {
    return (
      this.ledges().find((ledge, index) => {
        const column = Math.round(x - ledge.left);
        if (column < 0 || column >= ledge.drift.length) return false;
        const above = ledge.top(column) - y;
        return above < ledge.drift.heights[column] + 5 && above > (index === 0 ? -14 : -2);
      }) ?? null
    );
  }

  private press = (event: PointerEvent): void => {
    this.hand = { ...this.point(event), moved: 0 };
  };

  /** Moving across snow gathers it into a ball that rolls ahead of the finger. */
  private touch = (event: PointerEvent): void => {
    if (this.still) return;
    const { x, y } = this.point(event);
    const last = this.hand ?? { x, y, moved: 0 };
    const dx = x - last.x;
    this.hand = { x, y, moved: last.moved + Math.abs(dx) + Math.abs(y - last.y) };
    const ledge = this.ledgeAt(x, y);
    document.documentElement.style.cursor = ledge && ledge.drift === this.canopy ? "grab" : "";
    if (!ledge || Math.abs(dx) < 0.2) {
      if (!ledge) this.letGo();
      return;
    }
    let taken = 0;
    const steps = Math.min(30, Math.ceil(Math.abs(dx)));
    for (let i = 1; i <= steps; i++) taken += ledge.drift.sweep(Math.round(x - ledge.left - dx * (1 - i / steps)), 2);
    if (taken < 0.5 && !this.ball) return;
    if (!this.ball || !this.ball.held) this.ball = { ledge, x, y, vx: 0, vy: 0, snow: 0, held: true };
    this.ball.ledge = ledge;
    this.ball.snow = Math.min(90, this.ball.snow + taken);
    this.ball.x = x + Math.sign(dx) * 3;
    this.ball.vx = Math.max(-90, Math.min(90, dx * 14));
    if (taken > 2) this.puff(x, y, Math.min(5, Math.ceil(taken / 4)), dx * 5);
  };

  private release = (event: PointerEvent): void => {
    const hand = this.hand;
    this.letGo();
    if (event.pointerType !== "mouse") this.hand = null;
    if (this.still || !hand || hand.moved > 6) return;
    const { x, y } = this.point(event);
    if (this.ledgeAt(x, y)?.drift === this.canopy || Math.hypot(x - this.pose.x, y - this.pose.y - 8) < 14) this.shakeOff();
    else if ((event.target as Element).closest?.("button, a, input, .card, dialog") === null) this.cutKite(x, y);
  };

  private letGo(): void {
    if (this.ball?.held) this.ball.held = false;
  }

  /** A tap on the parachute drops everything on it. */
  private shakeOff(): void {
    const { left, top } = canopyAt(this.pose);
    this.canopy.heights.forEach((height, i) => {
      if (height > 0.5) this.puff(left + i, top(i) - height / 2, Math.ceil(height / 3), (i - CANOPY / 2) * 1.6);
      this.canopy.heights[i] = height * 0.1;
    });
    this.shake = 0.7;
  }

  private puff(x: number, y: number, count: number, push: number): void {
    const { falling } = this.fluff;
    for (let i = 0; i < count; i++) {
      const life = 0.7 + Math.random() * 0.9;
      this.sparks.push({
        x: x + (Math.random() - 0.5) * 4,
        y: y - Math.random() * 3,
        vx: push + (Math.random() - 0.5) * 22,
        vy: -8 - Math.random() * 20,
        life,
        max: life,
        colour: falling[i % falling.length],
        size: Math.random() > 0.6 ? 2 : 1,
      });
    }
  }

  /** Bo kata! Tapping a kite cuts its string. */
  private cutKite(x: number, y: number): void {
    if (this.cut || !this.zone) return;
    const camera = (this.depth / MAX_DEPTH) * TRAVEL;
    for (const layer of [...this.zone.front, ...this.zone.back]) {
      if (!layer.kite) continue;
      const at = this.spot(layer, camera);
      const middle = layer.image.width / 2;
      if (Math.hypot(x - at.x - middle, y - at.y - middle) > middle + 5) continue;
      this.cut = { layer, x: at.x, y: at.y, at: this.time };
      this.puff(x, y, 8, 0);
      return;
    }
  }

  resize(): void {
    const frame = this.canvas.parentElement;
    const cssWidth = frame?.clientWidth || window.innerWidth;
    const cssHeight = frame?.clientHeight || window.innerHeight;
    // Phones see more of the view, in blocks that are a whole number of real pixels.
    const dots = window.devicePixelRatio || 1;
    const scale = cssWidth < 700 ? Math.max(1, Math.round((7 / 3) * dots)) / dots : cssWidth < 1800 ? 4 : 5;
    const width = Math.ceil(cssWidth / scale);
    const height = Math.ceil(cssHeight / scale);
    if (width === this.width && height === this.height) return;
    this.width = width;
    this.height = height;
    this.canvas.width = width;
    this.canvas.height = height;
    this.canvas.style.width = `${width * scale}px`;
    this.canvas.style.height = `${height * scale}px`;
    this.ctx.imageSmoothingEnabled = false;
    this.zone = buildZone(this.zoneId, width, height);
    this.flakes = [];
    this.draw();
  }

  setZone(id: ZoneId): void {
    if (id === this.zoneId && this.zone) return;
    this.zoneId = id;
    this.wipe = this.still ? 0 : 1;
    this.zone = buildZone(id, this.width, this.height);
    this.flakes = [];
    this.edges.clear();
    this.canopy = new Drift(CANOPY, 9, 2.2, true);
    this.ball = null;
    this.cut = null;
    this.draw();
  }

  /** Where the pilot hangs, as fractions of the screen. */
  setAnchor(x: number, y: number): void {
    this.perched = null;
    this.moveTo(x, y);
  }

  /**
   * Stands the pilot on the rung an answer earned. Nothing yet, or a miss, is
   * the starting height above every rung.
   */
  perch(x: number, points: number): void {
    const again = points === 0 && (this.perched ?? 0) > 0;
    this.perched = points;
    this.moveTo(x, this.standing(points));
    // A new question is a new jump, so come in from the top.
    if (again && !this.still) this.anchorNow = ABOVE / this.height;
  }

  /**
   * Moves the scenery up or down on phones, so its landmark shows between a card
   * and whatever covers the bottom. In CSS pixels; leave both out to put it back.
   */
  setFrame(top?: number, bottom?: number): void {
    const row = (y: number) => (y / (this.canvas.clientHeight || 1)) * this.height;
    const { crown, foot } = this.zone ?? { crown: 0, foot: 0 };
    if (bottom !== undefined) this.pan = Math.round(row(bottom) - foot);
    else this.pan = top === undefined ? 0 : Math.round(Math.min(this.height * 0.2, Math.max(0, row(top) + 6 - crown)));
    if (this.still) {
      this.panNow = this.pan;
      this.draw();
    }
  }

  /** How much of the canvas shows between a phone's toolbars, in CSS pixels. */
  setSeen(height: number): void {
    this.seen = height;
  }

  /** Signs that belong to the title screen, level with a point in CSS pixels if given. */
  setTitled(titled: boolean, level?: number): void {
    this.titled = titled;
    this.signRow = level === undefined ? null : (level / (this.canvas.clientHeight || 1)) * this.height;
    if (this.still) this.draw();
  }

  /**
   * The height of each tier's rung, in canvas rows. The rungs are evenly
   * spaced so every name fits, and the 100 rung is the ground itself.
   */
  private rows(): { start: number; rungs: number[] } {
    const scale = (this.canvas.clientHeight || 1) / this.height;
    // The lowest name must clear the browser's own bar.
    const ground = Math.min(Math.round(this.height * GROUND) + BOOTS - 11, Math.floor((this.seen - 24) / scale));
    const start = Math.min(Math.round(64 / scale) + PILOT, Math.round(this.height * 0.42));
    return { start, rungs: TIERS.map((_, index) => Math.round(start + ((ground - start) * (index + 1)) / TIERS.length)) };
  }

  private standing(points: number): number {
    const { start, rungs } = this.rows();
    const index = TIERS.findIndex((tier) => tier.points === points);
    return ((index < 0 ? start : rungs[index]) - BOOTS) / this.height;
  }

  /** The rungs in CSS pixels, for the labels. */
  rungs(): number[] {
    const scale = (this.canvas.clientHeight || 1) / this.height;
    return this.rows().rungs.map((row) => row * scale);
  }

  /** Where the pilot is drawn, in CSS pixels. */
  pilot(): { x: number; chest: number; boots: number } {
    const scale = (this.canvas.clientHeight || 1) / this.height;
    return { x: this.pose.x * scale, chest: (this.pose.y - 3) * scale, boots: this.lifting() ? 0 : (this.pose.y + BOOTS) * scale };
  }

  private lifting(): boolean {
    return this.glide !== null && this.time < this.glide.start;
  }

  private moveTo(x: number, y: number): void {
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

  /**
   * Drops the pilot onto the rung for these points, while the scenery moves on
   * by the same points. Endless flights loop past 7,000 m.
   */
  descend(from: number, to: number, points: number, x: number, onLand: () => void): void {
    const waiting = this.perched === 0;
    this.perched = points;
    this.moveTo(x, this.standing(points));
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
    const above = waiting ? this.anchorNow : this.standing(0);
    this.glide = { from: start, to: this.wrap(to), above, below: this.anchorNow, start: this.time + (waiting ? 0 : LIFT), length: fallSeconds(points), points, onLand };
    // The labels read the pose before the next frame is drawn.
    this.pose = this.hang();
  }

  /** Ends the glide now. */
  skip(): void {
    if (this.glide) this.glide.start = this.time - this.glide.length;
  }

  /** How much of the current glide is done, 0 to 1. */
  private progress = (): number => {
    if (!this.glide) return 1;
    const t = Math.min(1, Math.max(0, (this.time - this.glide.start) / this.glide.length));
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
    if (!this.glide) this.anchorNow += (this.anchor - this.anchorNow) * Math.min(1, step * 5);
    this.anchorXNow += (this.anchorX - this.anchorXNow) * Math.min(1, step * 5);
    this.panNow += (this.pan - this.panNow) * Math.min(1, step * 4);
    this.wipe = Math.max(0, this.wipe - step * 1.6);
    this.shake = Math.max(0, this.shake - step * 2);
    this.snow(step);
    if (this.cut && this.time - this.cut.at > 6) this.cut = null;

    if (this.glide && this.lifting()) {
      const left = (this.glide.start - this.time) / LIFT;
      this.anchorNow = this.glide.above + (this.glide.below - this.glide.above) * left * left * (3 - 2 * left);
    } else if (this.glide) {
      const t = Math.min(1, (this.time - this.glide.start) / this.glide.length);
      const eased = this.progress();
      this.depth = this.glide.from + (this.glide.to - this.glide.from) * eased;
      this.anchorNow = this.glide.above + (this.anchor - this.glide.above) * eased;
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

  /** Falling, landing, piling up, sliding and rolling. */
  private snow(step: number): void {
    const { width: w, height: h, fluff } = this;
    this.pose = this.hang();
    if (this.time > this.lookAt) {
      this.lookAt = this.time + 0.15;
      this.findEdges();
    }
    const ledges = this.ledges();
    const count = Math.round((w * h) / (fluff.spacing * 1.6));
    while (this.flakes.length < count) {
      this.flakes.push({ x: Math.random() * w, y: Math.random() * h, fall: 11 + Math.random() * 17, phase: Math.random() * 7 });
    }
    const speed = this.speed();
    for (const flake of this.flakes) {
      const before = flake.y;
      flake.x += (Math.sin(this.time * 0.8 + flake.phase) * 5 + 3) * step;
      flake.y += (flake.fall - speed * 190) * step;
      if (flake.x > w) flake.x -= w;
      if (flake.y > h) flake.y = -2;
      if (flake.y < -4) flake.y = h;
      if (speed > 0.05) continue;
      for (const { drift, left, top } of ledges) {
        const column = Math.round(flake.x - left);
        if (column < 0 || column >= drift.length) continue;
        const surface = top(column) - drift.heights[column];
        if (before <= surface && flake.y >= surface) {
          drift.add(column, fluff.lump);
          flake.x = Math.random() * w;
          flake.y = -2 - Math.random() * 20;
          break;
        }
      }
    }
    for (const { drift, top } of ledges) drift.settle(top);

    // A fast drop blows the canopy clean.
    if (speed > 0.25) {
      const { left, top } = ledges[0];
      this.canopy.heights.forEach((height, i) => {
        if (height < 0.4 || Math.random() > step * 3) return;
        this.puff(left + i, top(i) - height, 1, 0);
        this.canopy.heights[i] = height * 0.35;
      });
    }
    this.roll(step, ledges);
  }

  private roll(step: number, ledges: Ledge[]): void {
    const ball = this.ball;
    if (!ball) return;
    // Ledges move, so look the ball's one up again.
    const ledge = ball.ledge && ledges.find((each) => each.drift === ball.ledge!.drift);
    const column = ledge ? Math.round(ball.x - ledge.left) : -1;
    if (ledge && column >= 0 && column < ledge.drift.length) {
      ball.y = ledge.top(column) - this.radius(ball);
      if (!ball.held) {
        const slope = ledge.top(Math.min(ledge.drift.length - 1, column + 3)) - ledge.top(Math.max(0, column - 3));
        ball.vx = (ball.vx + slope * 26 * step) * (1 - 0.5 * step);
        ball.x += ball.vx * step;
        ball.snow = Math.min(90, ball.snow + ledge.drift.sweep(column, 1) * 0.8);
      }
      return;
    }
    ball.ledge = null;
    ball.held = false;
    ball.vy += 130 * step;
    ball.x += ball.vx * step;
    ball.y += ball.vy * step;
    if (ball.y > this.height + 8) this.ball = null;
  }

  private radius(ball: Ball): number {
    return Math.min(6, 1 + Math.sqrt(ball.snow) * 0.55);
  }

  private spot(layer: Layer, camera: number): { x: number; y: number } {
    const { image, speed, drift = 0 } = layer;
    let x = layer.x;
    if (drift) {
      const span = this.width + image.width;
      x = ((((x + image.width + this.time * drift) % span) + span) % span) - image.width;
    }
    return { x: Math.round(x), y: Math.round(layer.y - camera * speed + this.panNow * (1 - this.depth / MAX_DEPTH)) };
  }

  private drawLayer(layer: Layer, camera: number): void {
    if (this.cut?.layer === layer || (layer.title && !this.titled)) return;
    const { x, y: at } = this.spot(layer, camera);
    const y = layer.title && this.signRow !== null ? Math.round(this.signRow - layer.image.height / 2) : at;
    if (y > this.height || y + layer.image.height < 0) return;
    this.ctx.drawImage(layer.image, x, y);
  }

  /** Where the pilot hangs this frame. */
  private hang(): PilotPose {
    const speed = this.speed();
    const sway = this.glide ? Math.sin((this.time - this.glide.start) * 2.6) : 0;
    const bank = sway * speed + Math.sin(this.time * 34) * this.shake * 0.25;
    const x = this.width * this.anchorXNow + Math.sin(this.time * 0.7) * 4 + sway * speed * this.width * 0.1;
    if (this.perched !== null) {
      // Boots on a rung stay put; waiting above them, the pilot bobs.
      const bob = this.perched === 0 ? Math.sin(this.time * 1.3) * 2 : 0;
      return { x, y: Math.round(this.height * this.anchorNow + bob), time: this.time, bank, speed };
    }
    const hover = this.height * this.anchorNow + Math.sin(this.time * 1.3) * 2 + speed * 5;
    // The last stretch brings the pilot's boots down to the ground.
    const near = Math.min(1, Math.max(0, (this.depth - 6_200) / 800)) ** 2;
    return { x, y: Math.round(hover + (this.height * GROUND - 11 - hover) * near), time: this.time, bank, speed };
  }

  private draw(): void {
    const { ctx, zone, width: w, height: h } = this;
    if (!zone) return;
    const camera = (this.depth / MAX_DEPTH) * TRAVEL;
    ctx.drawImage(zone.sky, 0, -Math.round(camera * zone.skySpeed));
    for (const layer of zone.back) this.drawLayer(layer, camera);
    this.drawFlakes(camera);

    this.pose = this.hang();
    for (const spark of this.sparks) {
      if (spark.colour !== "trail") continue;
      ctx.fillStyle = `rgba(255,255,255,${(0.75 * spark.life) / spark.max})`;
      ctx.fillRect(Math.round(spark.x), Math.round(spark.y), 1, Math.round(spark.size));
    }
    // Nothing may hide which rung the pilot is on.
    const clear = this.perched !== null;
    if (clear) for (const layer of zone.front) this.drawLayer(layer, camera);
    drawPilot(ctx, this.pose, this.canopy, this.fluff, this.zoneId);
    if (!clear) for (const layer of zone.front) this.drawLayer(layer, camera);
    this.drawCut();
    for (const { drift, left, top } of this.edges.values()) drift.draw(ctx, left, top, this.fluff);
    this.drawBall();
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

  private drawFlakes(camera: number): void {
    const { ctx, width: w, height: h, time, fluff } = this;
    this.flakes.forEach((flake, i) => {
      ctx.fillStyle = fluff.falling[i % fluff.falling.length];
      // Petals flip over as they fall.
      const flat = this.zoneId === "lahore" && Math.sin(time * 4 + flake.phase) > 0;
      ctx.fillRect(Math.round(flake.x), Math.round(flake.y), flat || i % 5 === 0 ? 2 : 1, i % 5 === 0 && !flat ? 2 : 1);
    });
    if (this.zoneId !== "lahore" || camera < TRAVEL * 0.55) return;
    ctx.fillStyle = "#ffe08a";
    for (let i = 0; i < 26; i++) {
      if (Math.sin(time * 2 + i * 1.7) < 0) continue;
      const y = (hash(i, 1, 5) * h - time * 3 - camera * 0.95) % h;
      ctx.fillRect(Math.round(hash(i, 0, 5) * w + Math.sin(time * 0.5 + i * 2) * 9), Math.round(y < 0 ? y + h : y), 1, 1);
    }
  }

  private drawBall(): void {
    const { ctx, ball, fluff } = this;
    if (!ball || ball.snow < 3) return;
    const r = this.radius(ball);
    const turn = Math.round(ball.x / 2);
    for (let dy = -Math.ceil(r); dy <= r; dy++) {
      const half = Math.floor(Math.sqrt(Math.max(0, r * r - dy * dy)));
      for (let dx = -half; dx <= half; dx++) {
        ctx.fillStyle = fluff === SNOW ? (dx + dy < -r * 0.4 ? "#ffffff" : dx + dy > r * 0.7 ? "#a9c4ea" : "#e3eefc") : fluff.settled(dx + turn, dy + 9, 0);
        ctx.fillRect(Math.round(ball.x) + dx, Math.round(ball.y) + dy, 1, 1);
      }
    }
  }

  /** A cut kite tumbles away under the shout every rooftop knows. */
  private drawCut(): void {
    if (!this.cut) return;
    const { ctx, cut, time } = this;
    const t = time - cut.at;
    ctx.save();
    ctx.translate(Math.round(cut.x + 10 + t * 16), Math.round(cut.y + 10 + t * t * 7 + Math.sin(t * 5) * 5));
    ctx.rotate(Math.sin(t * 3) * 0.7 + t * 0.4);
    ctx.drawImage(cut.layer.image, -cut.layer.image.width / 2, -cut.layer.image.width / 2);
    ctx.restore();
    if (t < 1.8) {
      ctx.font = '700 12px "Pixelify Sans", monospace';
      ctx.textAlign = "center";
      const x = Math.min(this.width - 34, Math.max(34, cut.x + 10));
      const y = Math.round(cut.y - 6 - t * 6);
      ctx.fillStyle = "#042418";
      for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) ctx.fillText("Bo kata!", x + dx, y + dy);
      ctx.fillStyle = "#ffc93d";
      ctx.fillText("Bo kata!", x, y);
    }
  }
}
