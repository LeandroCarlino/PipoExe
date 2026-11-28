import { EndingId, Locale, SaveData } from '../os/types';

const STORAGE_KEY = 'pipo_exe_save_v1';

function detectBrowserLocale(): Locale {
  if (typeof navigator === 'undefined') return 'es';
  const lang = (navigator.language || 'es').toLowerCase();
  if (lang.startsWith('pt')) return 'pt-BR';
  if (lang.startsWith('en')) return 'en';
  return 'es';
}

function isValidLocale(val: unknown): val is Locale {
  return val === 'es' || val === 'en' || val === 'pt-BR';
}

const DEFAULT_SAVE: SaveData = {
  unlockedEndings: [],
  sfxVolume: 0.7,
  voiceVolume: 0.75,
  reduceGlitch: false,
  locale: 'es',
};

export class SaveManager {
  private data: SaveData;

  constructor() {
    this.data = this.load();
  }

  private load(): SaveData {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return {
          ...DEFAULT_SAVE,
          unlockedEndings: [],
          locale: detectBrowserLocale(),
        };
      }
      const parsed = JSON.parse(raw) as Partial<SaveData>;
      const validEndings: EndingId[] = Array.isArray(parsed.unlockedEndings)
        ? parsed.unlockedEndings.filter(
            (e): e is EndingId => e === 'good' || e === 'bad' || e === 'secret'
          )
        : [];
      return {
        unlockedEndings: Array.from(new Set(validEndings)),
        sfxVolume:
          typeof parsed.sfxVolume === 'number'
            ? Math.max(0, Math.min(1, parsed.sfxVolume))
            : DEFAULT_SAVE.sfxVolume,
        voiceVolume:
          typeof parsed.voiceVolume === 'number'
            ? Math.max(0, Math.min(1, parsed.voiceVolume))
            : DEFAULT_SAVE.voiceVolume,
        reduceGlitch: Boolean(parsed.reduceGlitch),
        locale: isValidLocale(parsed.locale) ? parsed.locale : detectBrowserLocale(),
      };
    } catch {
      return { ...DEFAULT_SAVE, unlockedEndings: [], locale: detectBrowserLocale() };
    }
  }

  private persist(): void {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
    } catch {
      // Ignore storage quota or sandbox errors
    }
  }

  public getData(): SaveData {
    return {
      ...this.data,
      unlockedEndings: [...this.data.unlockedEndings],
    };
  }

  public unlockEnding(ending: EndingId): SaveData {
    if (!this.data.unlockedEndings.includes(ending)) {
      this.data.unlockedEndings = [...this.data.unlockedEndings, ending];
      this.persist();
    }
    return this.getData();
  }

  public updateSettings(
    partial: Partial<Pick<SaveData, 'sfxVolume' | 'voiceVolume' | 'reduceGlitch' | 'locale'>>
  ): SaveData {
    this.data = {
      ...this.data,
      ...partial,
    };
    this.persist();
    return this.getData();
  }
}

export const saveManager = new SaveManager();
