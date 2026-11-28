import { PipoMood } from '../os/types';

class AudioSynth {
  private ctx: AudioContext | null = null;
  private sfxVolume = 0.7;
  private voiceVolume = 0.75;

  // PC fan / tension ambience nodes
  private fanGain: GainNode | null = null;
  private fanFilter: BiquadFilterNode | null = null;
  private humOsc: OscillatorNode | null = null;
  private humGain: GainNode | null = null;
  private ambienceStarted = false;
  private musicStep = 0;
  private lastMusicNoteAt = 0;

  public setVolumes(sfx: number, voice: number): void {
    this.sfxVolume = Math.max(0, Math.min(1, sfx));
    this.voiceVolume = Math.max(0, Math.min(1, voice));
  }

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
    if (!this.ambienceStarted) {
      this.initAmbience();
    }
    return this.ctx;
  }

  private initAmbience(): void {
    if (!this.ctx || this.ambienceStarted) return;
    this.ambienceStarted = true;

    try {
      // Filtered noise for retro PC case fan
      const bufferSize = this.ctx.sampleRate * 2;
      const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + white * 0.029;
        b1 = 0.985 * b1 + white * 0.032;
        b2 = 0.95 * b2 + white * 0.048;
        output[i] = (b0 + b1 + b2 + white * 0.05) * 0.45;
      }

      const noise = this.ctx.createBufferSource();
      noise.buffer = noiseBuffer;
      noise.loop = true;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 180;
      filter.Q.value = 1.4;

      const gain = this.ctx.createGain();
      gain.gain.value = 0.0001;

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      noise.start();

      // Subtle CRT / PSU low hum
      const hum = this.ctx.createOscillator();
      hum.type = 'sawtooth';
      hum.frequency.value = 60;

      const humFilter = this.ctx.createBiquadFilter();
      humFilter.type = 'lowpass';
      humFilter.frequency.value = 140;

      const humGain = this.ctx.createGain();
      humGain.gain.value = 0.0001;

      hum.connect(humFilter);
      humFilter.connect(humGain);
      humGain.connect(this.ctx.destination);
      hum.start();

      this.fanFilter = filter;
      this.fanGain = gain;
      this.humOsc = hum;
      this.humGain = humGain;
    } catch {
      // Ignore if audio context not yet ready
    }
  }

  public updateAmbience(
    controlPercent: number,
    active: boolean,
    frozen: boolean,
    paused: boolean
  ): void {
    if (!this.ctx || !this.fanGain || !this.fanFilter || !this.humGain || !this.humOsc) {
      return;
    }
    const now = this.ctx.currentTime;
    if (paused || this.sfxVolume <= 0.01) {
      this.fanGain.gain.setTargetAtTime(0.0001, now, 0.15);
      this.humGain.gain.setTargetAtTime(0.0001, now, 0.15);
      return;
    }

    const tension = active ? Math.max(0, Math.min(1, controlPercent / 100)) : 0.05;
    const fanBase = frozen ? 0.015 : 0.025 + tension * 0.11;
    const fanFreq = frozen ? 110 : 170 + tension * 520;
    const humVol = frozen ? 0.004 : active ? 0.006 + tension * 0.032 : 0.005;
    const humFreq = frozen ? 48 : 58 + tension * 26;

    this.fanGain.gain.setTargetAtTime(fanBase * this.sfxVolume, now, 0.25);
    this.fanFilter.frequency.setTargetAtTime(fanFreq, now, 0.25);
    this.humGain.gain.setTargetAtTime(humVol * this.sfxVolume, now, 0.25);
    this.humOsc.frequency.setTargetAtTime(humFreq, now, 0.25);

    // Subtle procedural music-box ambience that detunes & slows with corruption
    if (active && !frozen) {
      const nowMs = Date.now();
      const intervalMs = 680 + tension * 520;
      if (nowMs - this.lastMusicNoteAt >= intervalMs) {
        this.lastMusicNoteAt = nowMs;
        this.playMusicBoxNote(tension);
      }
    }
  }

  private playMusicBoxNote(tension: number): void {
    if (!this.ctx || this.sfxVolume <= 0.02) return;
    // Cheerful major pentatonic in Phase 1 -> creepy tritone/minor detune as tension climbs
    const calmScale = [523.25, 659.25, 783.99, 987.77, 783.99, 659.25, 587.33, 493.88];
    const tenseScale = [311.13, 329.63, 293.66, 233.08, 277.18, 220.0, 207.65, 196.0];
    const idx = this.musicStep % calmScale.length;
    this.musicStep += 1;

    const baseFreq = tension < 0.32 ? calmScale[idx] : tenseScale[idx];
    const detuneFactor = 1 + (tension > 0.25 ? (Math.random() - 0.5) * 0.06 * tension : 0);
    const freq = baseFreq * detuneFactor;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = tension > 0.65 ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(freq, now);
    if (tension > 0.5) {
      osc.frequency.linearRampToValueAtTime(freq * 0.96, now + 0.55);
    }

    const vol = (0.026 + tension * 0.014) * this.sfxVolume;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.62);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.65);
  }

  public playBiosBeep(): void {
    const ctx = this.ensureContext();
    if (!ctx || this.sfxVolume <= 0) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'square';
    osc.frequency.value = 1000;
    gain.gain.setValueAtTime(0.08 * this.sfxVolume, now);
    gain.gain.setValueAtTime(0.08 * this.sfxVolume, now + 0.11);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.16);
  }

  public playStartup(): void {
    const ctx = this.ensureContext();
    if (!ctx || this.sfxVolume <= 0) return;
    const now = ctx.currentTime;
    // Nostalgic dreamy Win98-style chord arpeggio (EbMaj9 feel)
    const notes = [311.13, 392.0, 466.16, 587.33, 698.46, 932.33];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc2.type = 'sine';
      osc.frequency.value = freq;
      osc2.frequency.value = freq * 1.004;

      const start = now + idx * 0.095;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.085 * this.sfxVolume, start + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.1);

      osc.connect(gain);
      osc2.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc2.start(start);
      osc.stop(start + 1.15);
      osc2.stop(start + 1.15);
    });
  }

  public playClick(): void {
    const ctx = this.ensureContext();
    if (!ctx || this.sfxVolume <= 0) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(980, now);
    osc.frequency.exponentialRampToValueAtTime(220, now + 0.025);

    gain.gain.setValueAtTime(0.08 * this.sfxVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.028);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.032);
  }

  public playKeyType(): void {
    const ctx = this.ensureContext();
    if (!ctx || this.sfxVolume <= 0) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(480 + Math.random() * 140, now);
    osc.frequency.exponentialRampToValueAtTime(160, now + 0.02);

    gain.gain.setValueAtTime(0.045 * this.sfxVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.022);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.025);
  }

  public playError(): void {
    const ctx = this.ensureContext();
    if (!ctx || this.sfxVolume <= 0) return;
    const now = ctx.currentTime;
    // Dissonant Windows-style critical chord
    const freqs = [155.56, 220.0, 311.13, 440.0];
    freqs.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = i % 2 === 0 ? 'sawtooth' : 'square';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.linearRampToValueAtTime(freq * 0.96, now + 0.32);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 1100;

      gain.gain.setValueAtTime(0.065 * this.sfxVolume, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.38);
    });
  }

  public playPopup(): void {
    const ctx = this.ensureContext();
    if (!ctx || this.sfxVolume <= 0) return;
    const now = ctx.currentTime;
    const notes = [523.25, 659.25];
    notes.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      const t = now + idx * 0.055;
      osc.frequency.setValueAtTime(f, t);
      gain.gain.setValueAtTime(0.09 * this.sfxVolume, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.15);
    });
  }

  public playFreeze(): void {
    const ctx = this.ensureContext();
    if (!ctx || this.sfxVolume <= 0) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1200, now);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.42);
    gain.gain.setValueAtTime(0.14 * this.sfxVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.48);

    // Shimmer chime
    [1318.5, 1567.98, 2093.0].forEach((f, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'triangle';
      const t = now + i * 0.04;
      o.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.05 * this.sfxVolume, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
      o.connect(g);
      g.connect(ctx.destination);
      o.start(t);
      o.stop(t + 0.28);
    });
  }

  public playUnfreeze(): void {
    const ctx = this.ensureContext();
    if (!ctx || this.sfxVolume <= 0) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(620, now + 0.3);
    gain.gain.setValueAtTime(0.09 * this.sfxVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.36);
  }

  public playDeleteCore(): void {
    const ctx = this.ensureContext();
    if (!ctx || this.sfxVolume <= 0) return;
    const now = ctx.currentTime;
    // Dramatic digital rip + descending alarm
    const freqs = [880, 622.25, 440, 293.66, 185];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      const t = now + idx * 0.07;
      osc.frequency.setValueAtTime(f, t);
      osc.frequency.linearRampToValueAtTime(f * 0.78, t + 0.12);
      gain.gain.setValueAtTime(0.11 * this.sfxVolume, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.18);
    });
  }

  public playTrashCrush(): void {
    const ctx = this.ensureContext();
    if (!ctx || this.sfxVolume <= 0) return;
    const now = ctx.currentTime;
    const bufferSize = Math.floor(ctx.sampleRate * 0.18);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      const env = 1 - i / bufferSize;
      data[i] = (Math.random() * 2 - 1) * env * (i % 6 < 3 ? 1 : 0.3);
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1400, now);
    filter.frequency.exponentialRampToValueAtTime(420, now + 0.16);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.18 * this.sfxVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(now);
  }

  public playHijack(): void {
    const ctx = this.ensureContext();
    if (!ctx || this.sfxVolume <= 0) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.setValueAtTime(330, now + 0.05);
    osc.frequency.setValueAtTime(165, now + 0.1);
    gain.gain.setValueAtTime(0.09 * this.sfxVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.24);
  }

  public playVoiceBlip(mood: PipoMood): void {
    const ctx = this.ensureContext();
    if (!ctx || this.voiceVolume <= 0) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';

    let baseFreq = 520;
    let endFreq = 600;
    let duration = 0.055;
    let type: OscillatorType = 'square';
    let filterFreq = 2200;

    switch (mood) {
      case 'happy':
      case 'love':
        type = 'triangle';
        baseFreq = 540 + Math.random() * 190;
        endFreq = baseFreq * 1.14;
        duration = 0.05;
        filterFreq = 3200;
        break;
      case 'confused':
        type = 'triangle';
        baseFreq = 380 + Math.random() * 90;
        endFreq = baseFreq * 1.28;
        duration = 0.065;
        break;
      case 'sad':
        type = 'sine';
        baseFreq = 340 + Math.random() * 70;
        endFreq = baseFreq * 0.82;
        duration = 0.075;
        filterFreq = 1400;
        break;
      case 'angry':
        type = 'sawtooth';
        baseFreq = 165 + Math.random() * 65;
        endFreq = baseFreq * 0.78;
        duration = 0.07;
        filterFreq = 950;
        break;
      case 'glitch':
        type = 'sawtooth';
        baseFreq = Math.random() > 0.5 ? 110 + Math.random() * 80 : 740 + Math.random() * 420;
        endFreq = 95 + Math.random() * 620;
        duration = 0.065;
        filterFreq = 1800;
        break;
      case 'frozen':
        type = 'sine';
        baseFreq = 920;
        endFreq = 880;
        duration = 0.04;
        break;
    }

    osc.type = type;
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.linearRampToValueAtTime(endFreq, now + duration);
    filter.frequency.value = filterFreq;

    gain.gain.setValueAtTime(0.08 * this.voiceVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.01);
  }

  public playBsod(): void {
    const ctx = this.ensureContext();
    if (!ctx || this.sfxVolume <= 0) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc2.type = 'square';
    osc.frequency.value = 92;
    osc2.frequency.value = 139;
    gain.gain.setValueAtTime(0.14 * this.sfxVolume, now);
    gain.gain.setValueAtTime(0.14 * this.sfxVolume, now + 0.55);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);
    osc.connect(gain);
    osc2.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc2.start(now);
    osc.stop(now + 0.95);
    osc2.stop(now + 0.95);
  }

  public playGoodEnding(): void {
    const ctx = this.ensureContext();
    if (!ctx || this.sfxVolume <= 0) return;
    const now = ctx.currentTime;
    // Bittersweet shutdown cadence
    const notes = [659.25, 587.33, 493.88, 392.0, 293.66];
    notes.forEach((f, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      const t = now + i * 0.16;
      osc.frequency.setValueAtTime(f, t);
      gain.gain.setValueAtTime(0.09 * this.sfxVolume, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.85);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.9);
    });
  }

  public playSecretEnding(): void {
    const ctx = this.ensureContext();
    if (!ctx || this.sfxVolume <= 0) return;
    const now = ctx.currentTime;
    // Warm cozy music-box melody
    const notes = [523.25, 659.25, 783.99, 1046.5, 987.77, 1046.5];
    notes.forEach((f, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const t = now + i * 0.14;
      osc.frequency.setValueAtTime(f, t);
      gain.gain.setValueAtTime(0.09 * this.sfxVolume, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.75);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.8);
    });
  }

  public playModem56k(): void {
    const ctx = this.ensureContext();
    if (!ctx || this.sfxVolume <= 0) return;
    const now = ctx.currentTime;
    // Classic 56k dial-up DTMF + handshake chirps + carrier hiss
    const dtmf = [697, 1209, 770, 1336, 852, 1477];
    dtmf.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const t = now + idx * 0.065;
      osc.frequency.setValueAtTime(f, t);
      gain.gain.setValueAtTime(0.055 * this.sfxVolume, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.055);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.06);
    });

    const chirps = [2100, 1200, 2400, 980, 1850, 2225, 1450];
    chirps.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      const t = now + 0.42 + idx * 0.085;
      osc.frequency.setValueAtTime(f, t);
      osc.frequency.linearRampToValueAtTime(f * (idx % 2 === 0 ? 1.18 : 0.84), t + 0.07);
      gain.gain.setValueAtTime(0.045 * this.sfxVolume, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.08);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.085);
    });

    const bufLen = Math.floor(ctx.sampleRate * 0.45);
    const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < bufLen; i++) {
      ch[i] = (Math.random() * 2 - 1) * (1 - i / bufLen) * 0.35;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buf;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 1750;
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.11 * this.sfxVolume, now + 0.85);
    ng.gain.exponentialRampToValueAtTime(0.0001, now + 1.3);
    noise.connect(bp);
    bp.connect(ng);
    ng.connect(ctx.destination);
    noise.start(now + 0.85);
  }

  public playMailDing(): void {
    const ctx = this.ensureContext();
    if (!ctx || this.sfxVolume <= 0) return;
    const now = ctx.currentTime;
    [880, 1174.66].forEach((f, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      const t = now + i * 0.09;
      osc.frequency.setValueAtTime(f, t);
      gain.gain.setValueAtTime(0.08 * this.sfxVolume, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.27);
    });
  }

  public playAchievement(): void {
    const ctx = this.ensureContext();
    if (!ctx || this.sfxVolume <= 0) return;
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      const t = now + i * 0.075;
      osc.frequency.setValueAtTime(f, t);
      gain.gain.setValueAtTime(0.065 * this.sfxVolume, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.25);
    });
  }

  public playDefragBeep(): void {
    const ctx = this.ensureContext();
    if (!ctx || this.sfxVolume <= 0) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(1120, now);
    osc.frequency.exponentialRampToValueAtTime(520, now + 0.045);
    gain.gain.setValueAtTime(0.06 * this.sfxVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.055);
  }

  public playFormatTick(): void {
    const ctx = this.ensureContext();
    if (!ctx || this.sfxVolume <= 0) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(135, now);
    osc.frequency.exponentialRampToValueAtTime(75, now + 0.14);
    gain.gain.setValueAtTime(0.09 * this.sfxVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.17);
  }

  public playWindowThud(): void {
    const ctx = this.ensureContext();
    if (!ctx || this.sfxVolume <= 0) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(38, now + 0.19);
    gain.gain.setValueAtTime(0.22 * this.sfxVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.24);
  }

  public playCoolSynth(): void {
    const ctx = this.ensureContext();
    if (!ctx || this.sfxVolume <= 0) return;
    const now = ctx.currentTime;
    [329.63, 415.3, 493.88, 622.25].forEach((f, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 1800;
      const t = now + i * 0.05;
      osc.frequency.setValueAtTime(f, t);
      gain.gain.setValueAtTime(0.06 * this.sfxVolume, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.48);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.52);
    });
  }

  public playCrtPowerOn(): void {
    const ctx = this.ensureContext();
    if (!ctx || this.sfxVolume <= 0) return;
    const now = ctx.currentTime;
    const click = ctx.createOscillator();
    const clickGain = ctx.createGain();
    click.type = 'square';
    click.frequency.setValueAtTime(160, now);
    click.frequency.exponentialRampToValueAtTime(55, now + 0.04);
    clickGain.gain.setValueAtTime(0.18 * this.sfxVolume, now);
    clickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
    click.connect(clickGain);
    clickGain.connect(ctx.destination);
    click.start(now);
    click.stop(now + 0.05);

    const tube = ctx.createOscillator();
    const tubeGain = ctx.createGain();
    tube.type = 'sine';
    tube.frequency.setValueAtTime(1400, now + 0.04);
    tube.frequency.exponentialRampToValueAtTime(9200, now + 0.45);
    tubeGain.gain.setValueAtTime(0.0001, now + 0.04);
    tubeGain.gain.linearRampToValueAtTime(0.03 * this.sfxVolume, now + 0.14);
    tubeGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
    tube.connect(tubeGain);
    tubeGain.connect(ctx.destination);
    tube.start(now + 0.04);
    tube.stop(now + 0.52);
  }

  public playCrtPowerOff(): void {
    const ctx = this.ensureContext();
    if (!ctx || this.sfxVolume <= 0) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(3400, now);
    osc.frequency.exponentialRampToValueAtTime(70, now + 0.28);
    gain.gain.setValueAtTime(0.08 * this.sfxVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.32);
  }

  public playMechanicalKey(): void {
    const ctx = this.ensureContext();
    if (!ctx || this.sfxVolume <= 0) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(1450 + Math.random() * 240, now);
    osc.frequency.exponentialRampToValueAtTime(260, now + 0.018);
    gain.gain.setValueAtTime(0.06 * this.sfxVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.022);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.025);
  }

  public playHddSeek(): void {
    const ctx = this.ensureContext();
    if (!ctx || this.sfxVolume <= 0) return;
    const now = ctx.currentTime;
    [0, 0.032, 0.068].forEach((offset) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      const t = now + offset;
      osc.frequency.setValueAtTime(180 + Math.random() * 90, t);
      osc.frequency.exponentialRampToValueAtTime(75, t + 0.02);
      gain.gain.setValueAtTime(0.055 * this.sfxVolume, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.024);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.026);
    });
  }

  public playTapeClick(): void {
    const ctx = this.ensureContext();
    if (!ctx || this.sfxVolume <= 0) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(95, now + 0.035);
    gain.gain.setValueAtTime(0.11 * this.sfxVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.045);
  }
}

export const audioSynth = new AudioSynth();
