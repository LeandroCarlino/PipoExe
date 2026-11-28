import { Locale, PipoMood } from '../os/types';
import { musicEngine } from './MusicEngine';

type SpeakerRole = 'pipo' | 'vera';

class ExpressiveVoiceEngine {
  private lastSpokenAt = 0;

  private isSupported(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  }

  public stop(): void {
    if (!this.isSupported()) return;
    try {
      window.speechSynthesis.cancel();
      musicEngine.setDucked(false);
    } catch {
      // Ignore browser speech errors
    }
  }

  public speak(
    text: string,
    options: {
      locale: Locale;
      mood: PipoMood;
      volume: number;
      enabled: boolean;
      role?: SpeakerRole;
      force?: boolean;
    }
  ): void {
    if (!options.enabled || options.volume <= 0.02 || !this.isSupported()) return;

    const now = Date.now();
    if (!options.force && now - this.lastSpokenAt < 2600) return;
    this.lastSpokenAt = now;

    try {
      window.speechSynthesis.cancel();
      const cleaned = text.replace(/[*_~♥★❄⚠]/g, '').trim();
      if (!cleaned) return;

      const utter = new SpeechSynthesisUtterance(cleaned);
      const targetLang =
        options.locale === 'pt-BR' ? 'pt-BR' : options.locale === 'en' ? 'en-US' : 'es-ES';
      utter.lang = targetLang;

      const voices = window.speechSynthesis.getVoices();
      const exact = voices.find((v) => v.lang.toLowerCase() === targetLang.toLowerCase());
      const prefix = voices.find((v) =>
        v.lang.toLowerCase().startsWith(targetLang.slice(0, 2).toLowerCase())
      );
      if (exact || prefix) {
        utter.voice = exact ?? prefix ?? null;
      }

      utter.volume = Math.max(0, Math.min(1, options.volume));

      if (options.role === 'vera') {
        utter.pitch = 0.95;
        utter.rate = 0.96;
      } else {
        switch (options.mood) {
          case 'happy':
          case 'love':
            utter.pitch = 1.38;
            utter.rate = 1.08;
            break;
          case 'confused':
          case 'sad':
            utter.pitch = 1.15;
            utter.rate = 0.94;
            break;
          case 'angry':
            utter.pitch = 0.78;
            utter.rate = 1.14;
            break;
          case 'glitch':
            utter.pitch = 0.55;
            utter.rate = 1.18;
            break;
          case 'frozen':
            utter.pitch = 1.0;
            utter.rate = 0.72;
            break;
        }
      }

      utter.onstart = () => musicEngine.setDucked(true);
      utter.onend = () => musicEngine.setDucked(false);
      utter.onerror = () => musicEngine.setDucked(false);

      window.speechSynthesis.speak(utter);
    } catch {
      musicEngine.setDucked(false);
    }
  }
}

export const voiceEngine = new ExpressiveVoiceEngine();
