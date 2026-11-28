import {
  AchievementId,
  EndingId,
  Locale,
  SaveData,
  ThemeId,
  WallpaperId,
} from '../os/types';

const STORAGE_KEY = 'pipo_exe_save_v1';

const VALID_ENDINGS: EndingId[] = ['good', 'bad', 'secret', 'floppy', 'format', 'repair'];
const VALID_ACHIEVEMENTS: AchievementId[] = [
  'first_win',
  'all_endings',
  'no_freeze',
  'read_lore',
  'mines_winner',
  'konami_cool',
  'y2k_bug',
  'nightmare_survivor',
  'quiz_friend',
  'tape_decoder',
];
const VALID_WALLPAPERS: WallpaperId[] = [
  'teal98',
  'clouds98',
  'starry98',
  'vaporwave',
  'matrix',
  'pipo_pattern',
];
const VALID_THEMES: ThemeId[] = ['win98', 'hacker', 'y2k_pink', 'amber_crt'];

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
  runsCompleted: 0,
  lastEnding: null,
  achievements: [],
  wallpaper: 'teal98',
  theme: 'win98',
  nightmareMode: false,
  speedrunMode: false,
  bestTimeSeconds: null,
  ttsEnabled: true,
  playerColor: null,
  playerPromise: null,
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
          achievements: [],
          locale: detectBrowserLocale(),
        };
      }
      const parsed = JSON.parse(raw) as Partial<SaveData>;
      const validEndings: EndingId[] = Array.isArray(parsed.unlockedEndings)
        ? parsed.unlockedEndings.filter((e): e is EndingId =>
            VALID_ENDINGS.includes(e as EndingId)
          )
        : [];
      const validAchievements: AchievementId[] = Array.isArray(parsed.achievements)
        ? parsed.achievements.filter((a): a is AchievementId =>
            VALID_ACHIEVEMENTS.includes(a as AchievementId)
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
        runsCompleted:
          typeof parsed.runsCompleted === 'number' && parsed.runsCompleted >= 0
            ? Math.floor(parsed.runsCompleted)
            : 0,
        lastEnding: VALID_ENDINGS.includes(parsed.lastEnding as EndingId)
          ? (parsed.lastEnding as EndingId)
          : null,
        achievements: Array.from(new Set(validAchievements)),
        wallpaper: VALID_WALLPAPERS.includes(parsed.wallpaper as WallpaperId)
          ? (parsed.wallpaper as WallpaperId)
          : DEFAULT_SAVE.wallpaper,
        theme: VALID_THEMES.includes(parsed.theme as ThemeId)
          ? (parsed.theme as ThemeId)
          : DEFAULT_SAVE.theme,
        nightmareMode: Boolean(parsed.nightmareMode),
        speedrunMode: Boolean(parsed.speedrunMode),
        bestTimeSeconds:
          typeof parsed.bestTimeSeconds === 'number' && parsed.bestTimeSeconds > 0
            ? parsed.bestTimeSeconds
            : null,
        ttsEnabled:
          typeof parsed.ttsEnabled === 'boolean' ? parsed.ttsEnabled : DEFAULT_SAVE.ttsEnabled,
        playerColor: typeof parsed.playerColor === 'string' ? parsed.playerColor : null,
        playerPromise:
          typeof parsed.playerPromise === 'boolean' ? parsed.playerPromise : null,
      };
    } catch {
      return {
        ...DEFAULT_SAVE,
        unlockedEndings: [],
        achievements: [],
        locale: detectBrowserLocale(),
      };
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
      achievements: [...this.data.achievements],
    };
  }

  public unlockEnding(ending: EndingId): SaveData {
    if (!this.data.unlockedEndings.includes(ending)) {
      this.data.unlockedEndings = [...this.data.unlockedEndings, ending];
      this.persist();
    }
    return this.getData();
  }

  public recordEnding(ending: EndingId, elapsedSeconds: number): SaveData {
    if (!this.data.unlockedEndings.includes(ending)) {
      this.data.unlockedEndings = [...this.data.unlockedEndings, ending];
    }
    this.data.runsCompleted += 1;
    this.data.lastEnding = ending;
    if (ending !== 'bad' && elapsedSeconds > 0) {
      if (
        this.data.bestTimeSeconds === null ||
        elapsedSeconds < this.data.bestTimeSeconds
      ) {
        this.data.bestTimeSeconds = Math.round(elapsedSeconds * 10) / 10;
      }
    }
    this.persist();
    return this.getData();
  }

  public unlockAchievement(id: AchievementId): { saveData: SaveData; isNew: boolean } {
    if (this.data.achievements.includes(id)) {
      return { saveData: this.getData(), isNew: false };
    }
    this.data.achievements = [...this.data.achievements, id];
    this.persist();
    return { saveData: this.getData(), isNew: true };
  }

  public updateSettings(
    partial: Partial<
      Pick<
        SaveData,
        | 'sfxVolume'
        | 'voiceVolume'
        | 'reduceGlitch'
        | 'locale'
        | 'wallpaper'
        | 'theme'
        | 'nightmareMode'
        | 'speedrunMode'
        | 'ttsEnabled'
        | 'playerColor'
        | 'playerPromise'
      >
    >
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
