class AdaptiveMusicEngine {
  private ctx: AudioContext | null = null;
  private step = 0;
  private lastBeatAt = 0;
  private ducked = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setDucked(ducked: boolean): void {
    this.ducked = ducked;
  }

  public tick(
    act: 1 | 2 | 3,
    active: boolean,
    frozen: boolean,
    paused: boolean,
    sfxVolume: number
  ): void {
    if (!active || paused || sfxVolume <= 0.02) return;
    const nowMs = Date.now();
    const beatMs = frozen ? 720 : act === 3 ? 250 : act === 2 ? 360 : 520;
    if (nowMs - this.lastBeatAt < beatMs) return;
    this.lastBeatAt = nowMs;

    const ctx = this.ensureContext();
    if (!ctx) return;

    const duckMult = this.ducked ? 0.35 : 1.0;
    const vol = sfxVolume * duckMult;
    const idx = this.step % 16;
    this.step += 1;

    if (frozen) {
      // Frozen crystal shimmer
      if (idx % 4 === 0) {
        this.playTone(ctx, 987.77, 'sine', 0.35, 0.018 * vol, 1400);
      }
      return;
    }

    // Stem 1: Warm 1998 Electric Piano / Nostalgic Pad (Act 1 dominant, fades in Act 3)
    const calmNotes = [261.63, 329.63, 392.0, 493.88, 392.0, 329.63, 293.66, 349.23];
    if (act === 1 || (act === 2 && idx % 2 === 0)) {
      const f = calmNotes[idx % calmNotes.length];
      const stem1Vol = (act === 1 ? 0.032 : 0.016) * vol;
      this.playTone(ctx, f, 'triangle', 0.45, stem1Vol, 1800);
    }

    // Stem 2: Suspense Synth Bass & Detuned Arpeggio (Act 2 & Act 3)
    if (act >= 2) {
      const bassNotes = [110.0, 110.0, 130.81, 103.83, 110.0, 110.0, 146.83, 98.0];
      if (idx % 2 === 0) {
        const bf = bassNotes[(idx / 2) % bassNotes.length];
        this.playTone(ctx, bf, 'sawtooth', 0.24, 0.024 * vol, 520);
      }
      const arpNotes = [440, 523.25, 493.88, 622.25];
      if (idx % 4 === 1) {
        this.playTone(ctx, arpNotes[idx % arpNotes.length], 'square', 0.14, 0.012 * vol, 1200);
      }
    }

    // Stem 3: Boss Industrial Pulse & Percussion (Act 3)
    if (act === 3) {
      if (idx % 2 === 0) {
        this.playKick(ctx, 0.045 * vol);
      }
      if (idx % 4 === 2) {
        this.playHiHat(ctx, 0.02 * vol);
      }
      if (idx % 8 === 0) {
        this.playTone(ctx, 155.56, 'sawtooth', 0.4, 0.022 * vol, 900);
      }
    }
  }

  private playTone(
    ctx: AudioContext,
    freq: number,
    type: OscillatorType,
    duration: number,
    volume: number,
    cutoff: number
  ): void {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    filter.type = 'lowpass';
    filter.frequency.value = cutoff;

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  private playKick(ctx: AudioContext, volume: number): void {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(115, now);
    osc.frequency.exponentialRampToValueAtTime(40, now + 0.12);
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.16);
  }

  private playHiHat(ctx: AudioContext, volume: number): void {
    const len = Math.floor(ctx.sampleRate * 0.04);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      ch[i] = (Math.random() * 2 - 1) * (1 - i / len);
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 5500;
    const gain = ctx.createGain();
    gain.gain.value = volume;
    src.connect(hp);
    hp.connect(gain);
    gain.connect(ctx.destination);
    src.start();
  }
}

export const musicEngine = new AdaptiveMusicEngine();
