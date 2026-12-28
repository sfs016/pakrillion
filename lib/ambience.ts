import type { ZoneId } from "./zones";

/** The strokes and textures the background is made of. `Sound` provides them. */
export interface Kit {
  ctx: AudioContext;
  noise: AudioBuffer;
  ge: (at: number, volume: number, out: AudioNode) => void;
  na: (at: number, volume: number, out: AudioNode) => void;
}

/** How far ahead to schedule, so a busy page can't make the tabla stumble. */
const AHEAD_S = 0.6;
const BEAT_S = 60 / 92 / 2;

const between = (low: number, high: number) => low + Math.random() * (high - low);

interface Player {
  /** When this part plays next, on the audio clock. */
  next: number;
  /** Plays at a moment and returns how long to wait before the next. */
  play: (at: number) => number;
}

/** What each place sounds like: evening traffic over Lahore, a slow tune in the wind on K2. */
export class Ambience {
  private bus: Record<ZoneId, GainNode>;
  private parts: Record<ZoneId, Player[]>;
  private zone: ZoneId = "k2";
  private echo: DelayNode;
  private level = 1.8;

  constructor(
    private kit: Kit,
    out: AudioNode,
  ) {
    const { ctx } = kit;
    const bus = () => {
      const gain = ctx.createGain();
      gain.gain.value = 0;
      gain.connect(out);
      return gain;
    };
    this.bus = { k2: bus(), lahore: bus() };

    // Valley echo for the K2 tune.
    this.echo = ctx.createDelay(1);
    this.echo.delayTime.value = 0.46;
    const again = ctx.createGain();
    again.gain.value = 0.36;
    this.echo.connect(again).connect(this.echo);
    again.connect(this.bus.k2);

    this.rumble();
    const now = ctx.currentTime;
    const part = (delay: number, play: Player["play"]): Player => ({ next: now + delay, play });
    this.parts = {
      lahore: [
        part(0.6, this.groove),
        part(2.5, this.horn),
        part(1.5, this.pigeon),
        part(5, this.rickshaw),
      ],
      k2: [part(0.8, this.tune), part(0.2, this.drone)],
    };
    setInterval(this.schedule, 200);
  }

  setZone(zone: ZoneId): void {
    this.zone = zone;
    this.fade();
  }

  /** Quieter while the player is thinking. */
  setThinking(thinking: boolean): void {
    this.level = thinking ? 1 : 1.8;
    this.fade();
  }

  private fade(): void {
    const now = this.kit.ctx.currentTime;
    for (const id of Object.keys(this.bus) as ZoneId[]) {
      this.bus[id].gain.setTargetAtTime(id === this.zone ? this.level : 0, now, 0.5);
    }
  }

  private schedule = (): void => {
    const { ctx } = this.kit;
    if (ctx.state !== "running") return;
    const now = ctx.currentTime;
    for (const part of this.parts[this.zone]) {
      // After a pause or a change of place, start fresh instead of catching up.
      if (part.next < now) part.next = now + 0.05;
      while (part.next < now + AHEAD_S) part.next += part.play(part.next);
    }
  };

  /** Something out in the street: soft, distant and off to one side. */
  private far(volume: number, cutoff: number, out: AudioNode): AudioNode {
    const { ctx } = this.kit;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = cutoff;
    const gain = ctx.createGain();
    gain.gain.value = volume;
    const pan = ctx.createStereoPanner();
    pan.pan.value = between(-0.7, 0.7);
    filter.connect(gain).connect(pan).connect(out);
    return filter;
  }

  private tone(frequency: number, at: number, length: number, volume: number, type: OscillatorType, out: AudioNode, attack = 0.012): OscillatorNode {
    const { ctx } = this.kit;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, at);
    gain.gain.setValueAtTime(0, at);
    gain.gain.linearRampToValueAtTime(volume, at + attack);
    gain.gain.setValueAtTime(volume, at + Math.max(attack, length - 0.03));
    gain.gain.linearRampToValueAtTime(0, at + length);
    osc.connect(gain).connect(out);
    osc.start(at);
    osc.stop(at + length + 0.02);
    return osc;
  }

  /** The steady hum of a road a few streets away. */
  private rumble(): void {
    const { ctx, noise } = this.kit;
    const source = ctx.createBufferSource();
    source.buffer = noise;
    source.loop = true;
    source.playbackRate.value = 0.5;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 300;
    filter.Q.value = 0.6;
    const gain = ctx.createGain();
    gain.gain.value = 0.03;
    const drift = ctx.createOscillator();
    const depth = ctx.createGain();
    drift.frequency.value = 0.11;
    depth.gain.value = 0.014;
    drift.connect(depth).connect(gain.gain);
    source.connect(filter).connect(gain).connect(this.bus.lahore);
    source.start();
    drift.start();
  }

  /** Keherwa, the eight-beat cycle of qawwali and film songs, with room to breathe. */
  private bar = 0;
  private groove = (at: number): number => {
    const bar = this.bar++ % 6;
    if (bar < 4) {
      const { ge, na } = this.kit;
      const out = this.bus.lahore;
      const strokes: [beat: number, bass: number, treble: number][] = [
        [0, 1, 0.9],
        [1, 0.6, 0],
        [2, 0, 0.8],
        [3, 0, 0.45],
        [4, 0, 0.8],
        [5, 0, 0.35],
        [6, 0.9, 0.6],
        [7, 0, 0.8],
      ];
      for (const [beat, bass, treble] of strokes) {
        const when = at + beat * BEAT_S + Math.random() * 0.008;
        if (bass) ge(when, bass * 0.11, out);
        if (treble) na(when, treble * 0.045, out);
      }
      if (bar === 3) for (let i = 0; i < 3; i++) na(at + (7.25 + i * 0.25) * BEAT_S, 0.03, out);
    }
    return BEAT_S * 8;
  };

  private horn = (at: number): number => {
    const kind = Math.random();
    const out = this.far(0.05, 1_700, this.bus.lahore);
    if (kind < 0.55) {
      // A rickshaw's pee-peep.
      for (const [start, length] of [[0, 0.11], [0.17, 0.2]]) {
        this.tone(622, at + start, length, 0.6, "square", out);
        this.tone(740, at + start, length, 0.4, "square", out);
      }
    } else if (kind < 0.9) {
      this.tone(415, at, 0.34, 0.6, "sawtooth", out);
      this.tone(523, at, 0.34, 0.6, "sawtooth", out);
    } else {
      // A painted truck shows off its musical horn.
      [523, 659, 784, 659, 784].forEach((note, i) => this.tone(note, at + i * 0.13, 0.12, 0.7, "square", out));
    }
    return between(6, 13);
  };

  /** Ghutar-ghoon, from the mosque courtyard. */
  private pigeon = (at: number): number => {
    const { ctx } = this.kit;
    const out = this.far(0.11, 1_400, this.bus.lahore);
    const pitch = between(400, 470);
    const coos = Math.random() < 0.5 ? 1 : 2;
    for (let i = 0; i < coos; i++) {
      const start = at + i * 1.15;
      this.tone(pitch * 0.92, start, 0.16, 0.5, "sine", out, 0.04);
      for (const [ratio, volume] of [[1, 0.8], [2, 0.16]]) {
        const coo = this.tone(pitch * ratio, start + 0.24, 0.6, volume, "sine", out, 0.09);
        coo.frequency.linearRampToValueAtTime(pitch * ratio * 1.12, start + 0.45);
        coo.frequency.linearRampToValueAtTime(pitch * ratio * 0.9, start + 0.84);
        // The purr in the throat.
        const purr = ctx.createOscillator();
        const depth = ctx.createGain();
        purr.frequency.value = 24;
        depth.gain.value = 16 * ratio;
        purr.connect(depth).connect(coo.frequency);
        purr.start(start + 0.24);
        purr.stop(start + 0.86);
      }
    }
    return between(5, 11);
  };

  /** A two-stroke puttering past, from one side to the other. */
  private rickshaw = (at: number): number => {
    const { ctx } = this.kit;
    const length = between(3.5, 5);
    const engine = ctx.createOscillator();
    engine.type = "sawtooth";
    engine.frequency.setValueAtTime(44, at);
    engine.frequency.linearRampToValueAtTime(37, at + length);
    const body = ctx.createBiquadFilter();
    body.type = "bandpass";
    body.frequency.value = 620;
    body.Q.value = 1.1;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, at);
    gain.gain.linearRampToValueAtTime(0.055, at + length * 0.45);
    gain.gain.linearRampToValueAtTime(0, at + length);
    const pan = ctx.createStereoPanner();
    const side = Math.random() < 0.5 ? -0.8 : 0.8;
    pan.pan.setValueAtTime(side, at);
    pan.pan.linearRampToValueAtTime(-side, at + length);
    engine.connect(body).connect(gain).connect(pan).connect(this.bus.lahore);
    engine.start(at);
    engine.stop(at + length + 0.05);
    return length + between(9, 18);
  };

  /** A few plucked notes of Pahadi, the mountain raag, never the same twice. */
  private step = 3;
  private tune = (at: number): number => {
    const { ctx } = this.kit;
    const scale = [294, 330, 370, 440, 494, 587, 659, 740];
    const notes = 3 + Math.floor(Math.random() * 4);
    let when = at;
    for (let i = 0; i < notes; i++) {
      this.step = Math.max(0, Math.min(scale.length - 1, this.step + Math.floor(between(-2, 3))));
      for (const [ratio, volume, length] of [[1, 0.055, 1.5], [2, 0.018, 0.8], [3, 0.008, 0.4]]) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.value = scale[this.step] * ratio;
        gain.gain.setValueAtTime(0.0001, when);
        gain.gain.exponentialRampToValueAtTime(volume, when + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.0001, when + length);
        osc.connect(gain);
        gain.connect(this.bus.k2);
        gain.connect(this.echo);
        osc.start(when);
        osc.stop(when + length + 0.05);
      }
      when += [0.33, 0.66, 0.66, 0.99][Math.floor(Math.random() * 4)];
    }
    return when - at + between(1.6, 3.4);
  };

  /** Two long notes underneath, breathing in and out. */
  private drone = (at: number): number => {
    const { ctx } = this.kit;
    for (const [frequency, volume] of [[220, 0.016], [294, 0.014], [441, 0.006]]) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.value = frequency;
      gain.gain.setValueAtTime(0, at);
      gain.gain.linearRampToValueAtTime(volume, at + 3.5);
      gain.gain.linearRampToValueAtTime(0, at + 9);
      osc.connect(gain).connect(this.bus.k2);
      osc.start(at);
      osc.stop(at + 9.1);
    }
    return 6.5;
  };
}
