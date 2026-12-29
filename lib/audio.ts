import { Ambience } from "./ambience";
import type { ZoneId } from "./zones";

/** The breeze when nothing is falling: more of it up on K2. */
const BREEZE: Record<ZoneId, number> = { k2: 0.022, lahore: 0.006 };

/** Every sound is synthesised on the spot; there are no audio files. */
export class Sound {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private wind: GainNode | null = null;
  private windTone: BiquadFilterNode | null = null;
  private noise: AudioBuffer | null = null;
  private muted: boolean;
  private ambience: Ambience | null = null;
  private thinking = false;

  constructor(
    muted: boolean,
    private zone: ZoneId,
  ) {
    this.muted = muted;
  }

  setZone(zone: ZoneId): void {
    this.zone = zone;
    this.ambience?.setZone(zone);
    if (this.ctx) this.wind?.gain.setTargetAtTime(BREEZE[zone], this.ctx.currentTime, 0.5);
  }

  /** Turns the background down while a question is open. */
  setThinking(thinking: boolean): void {
    this.thinking = thinking;
    this.ambience?.setThinking(thinking);
  }

  /** Browsers only allow sound after a tap, so call this from one. */
  unlock(): void {
    if (this.ctx) {
      if (this.ctx.state !== "running" && !document.hidden) void this.ctx.resume();
      return;
    }
    if (typeof AudioContext === "undefined") return;
    const ctx = new AudioContext();
    this.ctx = ctx;
    this.master = ctx.createGain();
    this.master.gain.value = this.muted ? 0 : 0.7;
    const limiter = ctx.createDynamicsCompressor();
    this.master.connect(limiter).connect(ctx.destination);

    this.noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const data = this.noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;

    // A constant breeze that swells when we glide.
    const source = ctx.createBufferSource();
    source.buffer = this.noise;
    source.loop = true;
    this.windTone = ctx.createBiquadFilter();
    this.windTone.type = "bandpass";
    this.windTone.frequency.value = 300;
    this.windTone.Q.value = 0.7;
    this.wind = ctx.createGain();
    this.wind.gain.value = BREEZE[this.zone];
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 0.17;
    lfoGain.gain.value = 0.005;
    lfo.connect(lfoGain).connect(this.wind.gain);
    source.connect(this.windTone).connect(this.wind).connect(this.master);
    source.start();
    lfo.start();

    this.ambience = new Ambience({ ctx, noise: this.noise, ge: this.geAt, na: this.naAt }, this.master);
    this.ambience.setThinking(this.thinking);
    this.ambience.setZone(this.zone);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) void ctx.suspend();
      else void ctx.resume();
    });
  }

  setMuted(muted: boolean): void {
    this.muted = muted;
    if (this.ctx && this.master) this.master.gain.setTargetAtTime(muted ? 0 : 0.7, this.ctx.currentTime, 0.03);
  }

  private pluck(frequency: number, at: number, length: number, volume: number, type: OscillatorType = "triangle"): void {
    const { ctx, master } = this;
    if (!ctx || !master) return;
    const t = ctx.currentTime + at;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = frequency;
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(volume, t + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
    osc.connect(gain).connect(master);
    osc.start(t);
    osc.stop(t + length + 0.05);
  }

  private hiss(at: number, length: number, volume: number, frequency: number, type: BiquadFilterType = "bandpass"): void {
    const { ctx, master, noise } = this;
    if (!ctx || !master || !noise) return;
    const t = ctx.currentTime + at;
    const source = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    source.buffer = noise;
    filter.type = type;
    filter.frequency.value = frequency;
    gain.gain.setValueAtTime(volume, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
    source.connect(filter).connect(gain).connect(master);
    source.start(t, Math.random());
    source.stop(t + length + 0.02);
  }

  /**
   * Bass drum of the tabla pair: a note that bends upward. Phone speakers can't
   * play the drum's own pitch, so its overtones and the slap of the palm carry it.
   */
  private geAt = (t: number, volume: number, out: AudioNode): void => {
    const { ctx } = this;
    if (!ctx) return;
    for (const [ratio, share, length] of [[1, 0.8, 0.4], [2, 0.6, 0.32], [3, 0.4, 0.24], [4.1, 0.2, 0.14]]) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.setValueAtTime(98 * ratio, t);
      osc.frequency.exponentialRampToValueAtTime(150 * ratio, t + 0.17);
      gain.gain.setValueAtTime(volume * share, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
      osc.connect(gain).connect(out);
      osc.start(t);
      osc.stop(t + length + 0.03);
    }
    this.slap(t, 0.03, volume * 0.5, 700, out);
  };

  /** The bright, ringing treble stroke. */
  private naAt = (t: number, volume: number, out: AudioNode): void => {
    const { ctx } = this;
    if (!ctx) return;
    for (const [frequency, share, length] of [[587, 1, 0.24], [1174, 0.6, 0.16], [1761, 0.35, 0.1], [2348, 0.15, 0.06]]) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = frequency;
      gain.gain.setValueAtTime(volume * share, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
      osc.connect(gain).connect(out);
      osc.start(t);
      osc.stop(t + length + 0.03);
    }
    this.slap(t, 0.02, volume * 0.8, 3_000, out);
  };

  /** Skin on skin at the start of a stroke. */
  private slap(t: number, length: number, volume: number, frequency: number, out: AudioNode): void {
    const { ctx, noise } = this;
    if (!ctx || !noise) return;
    const source = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    source.buffer = noise;
    filter.type = "bandpass";
    filter.frequency.value = frequency;
    gain.gain.setValueAtTime(volume, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
    source.connect(filter).connect(gain).connect(out);
    source.start(t, Math.random());
    source.stop(t + length + 0.02);
  }

  private ge(at: number, volume = 0.4): void {
    if (this.ctx && this.master) this.geAt(this.ctx.currentTime + at, volume, this.master);
  }

  private na(at: number, volume = 0.22): void {
    if (this.ctx && this.master) this.naAt(this.ctx.currentTime + at, volume, this.master);
  }

  private swell(length: number, strength: number): void {
    const { ctx, wind, windTone } = this;
    if (!ctx || !wind || !windTone) return;
    const t = ctx.currentTime;
    wind.gain.cancelScheduledValues(t);
    const calm = BREEZE[this.zone];
    wind.gain.setTargetAtTime(calm + strength * 0.1, t, 0.25);
    wind.gain.setTargetAtTime(calm, t + length * 0.6, 0.5);
    windTone.frequency.cancelScheduledValues(t);
    windTone.frequency.setTargetAtTime(300 + strength * 450, t, 0.3);
    windTone.frequency.setTargetAtTime(300, t + length * 0.6, 0.5);
    // Canopy flutter: quick soft flaps.
    for (let i = 0; i < 7 * strength + 3; i++) this.hiss(i * 0.11 + Math.random() * 0.03, 0.07, 0.03 + strength * 0.03, 210, "lowpass");
  }

  click(): void {
    this.pluck(660, 0, 0.06, 0.08, "square");
  }

  jump(): void {
    this.swell(1.8, 0.8);
    this.ge(0, 0.45);
    this.na(0.18);
    this.na(0.3);
    this.ge(0.42, 0.45);
  }

  tick(urgent: boolean): void {
    this.na(0, urgent ? 0.2 : 0.1);
  }

  suggest(): void {
    this.pluck(587, 0, 0.14, 0.12);
    this.pluck(784, 0.1, 0.2, 0.12);
  }

  retry(): void {
    this.pluck(233, 0, 0.12, 0.12);
    this.pluck(220, 0.09, 0.14, 0.12);
  }

  /** The rush of air while the answer falls. */
  fall(seconds: number): void {
    this.swell(seconds, 0.7);
  }

  /** One tier line going by, a step higher each time. */
  pass(tier: number): void {
    this.pluck([294, 330, 392, 440, 494, 587][tier], 0, 0.18, 0.12);
    this.na(0, 0.12);
  }

  /** Bigger points, longer phrase: Raag Pahadi-ish notes over a tabla roll. */
  score(points: number): void {
    if (points === 0) {
      this.pluck(196, 0, 0.28, 0.16, "sawtooth");
      this.pluck(147, 0.16, 0.42, 0.16, "sawtooth");
      return;
    }
    const scale = [392, 440, 494, 587, 659, 784, 880, 988, 1175];
    const notes = points >= 100 ? 9 : points >= 85 ? 6 : points >= 60 ? 5 : points >= 30 ? 3 : 2;
    const gap = 0.095;
    for (let i = 0; i < notes; i++) {
      this.pluck(scale[i], i * gap, 0.5, 0.13);
      this.pluck(scale[i] * 2, i * gap, 0.24, 0.04, "sine");
    }
    if (points === 15) {
      // Oversmart gets a cheeky slide.
      this.pluck(523, 0.24, 0.12, 0.1, "square");
      this.pluck(494, 0.34, 0.2, 0.08, "square");
    }
    if (points >= 60) {
      [0, 2, 3, 5, 6, 8].forEach((beat, i) => (i % 2 ? this.na(beat * gap) : this.ge(beat * gap, 0.4)));
    }
    if (points >= 100) {
      for (let i = 0; i < 12; i++) (i % 3 ? this.na : this.ge).call(this, 0.95 + i * 0.085, 0.28);
      for (const f of [587, 740, 880, 1175]) this.pluck(f, 1.95, 1.8, 0.09);
      this.ge(1.95, 0.6);
    }
  }

  life(): void {
    [523, 659, 784, 1047].forEach((f, i) => this.pluck(f, 0.5 + i * 0.08, 0.4, 0.12));
  }

  landing(): void {
    this.swell(2, 0.6);
    [392, 494, 587, 784].forEach((f, i) => this.pluck(f, i * 0.13, 1.2, 0.1));
    this.ge(0, 0.5);
    this.ge(0.39, 0.5);
  }
}
