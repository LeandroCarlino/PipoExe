export type Locale = 'es' | 'en' | 'pt-BR';

export type AppId =
  | 'explorer'
  | 'notepad'
  | 'taskmgr'
  | 'cmd'
  | 'recycle'
  | 'popup'
  | 'installer'
  | 'mail'
  | 'chat'
  | 'mines'
  | 'defrag'
  | 'imgview'
  | 'customize'
  | 'browser'
  | 'quiz'
  | 'tapes'
  | 'paint';

export type EndingId = 'good' | 'bad' | 'secret' | 'floppy' | 'format' | 'repair';

export type AchievementId =
  | 'first_win'
  | 'all_endings'
  | 'no_freeze'
  | 'read_lore'
  | 'mines_winner'
  | 'konami_cool'
  | 'y2k_bug'
  | 'nightmare_survivor'
  | 'quiz_friend'
  | 'tape_decoder';

export type WallpaperId =
  | 'teal98'
  | 'clouds98'
  | 'starry98'
  | 'vaporwave'
  | 'matrix'
  | 'pipo_pattern';

export type ThemeId = 'win98' | 'hacker' | 'y2k_pink' | 'amber_crt';

export type PipoMood =
  | 'happy'
  | 'confused'
  | 'sad'
  | 'angry'
  | 'glitch'
  | 'frozen'
  | 'love';

export type GamePhase =
  | 'desktop_idle'
  | 'phase1_friendly'
  | 'phase2_suspicious'
  | 'phase3_panic'
  | 'phase4_boss'
  | 'ending_good'
  | 'ending_bad'
  | 'ending_secret'
  | 'ending_floppy'
  | 'ending_format'
  | 'ending_repair';

export type CoreFileKey = 'corazon' | 'memoria' | 'voz';

export type FileNodeType =
  | 'folder'
  | 'text'
  | 'core'
  | 'clone'
  | 'executable'
  | 'system'
  | 'secret'
  | 'image'
  | 'patch';

export type IconKind =
  | 'pc'
  | 'folder'
  | 'folder_locked'
  | 'recycle_empty'
  | 'recycle_full'
  | 'notepad'
  | 'dll'
  | 'sys'
  | 'dat'
  | 'clone'
  | 'pipo'
  | 'cmd'
  | 'taskmgr'
  | 'heart'
  | 'warning'
  | 'mail'
  | 'chat'
  | 'mines'
  | 'defrag'
  | 'image'
  | 'customize'
  | 'floppy'
  | 'patch'
  | 'browser'
  | 'quiz'
  | 'tapes'
  | 'paint';

export interface FileNode {
  id: string;
  name: string;
  corruptedName?: string;
  path: string;
  parentPath: string;
  type: FileNodeType;
  icon: IconKind;
  sizeKB: number;
  coreKey?: CoreFileKey;
  content?: string;
  originalContent?: string;
  imageUrl?: string;
  secretRevealCode?: string;
  locked?: boolean;
  inUseByPipo?: boolean;
  deleted?: boolean;
  desktopPos?: { col: number; row: number };
}

export interface PopupPayload {
  variant:
    | 'love_check'
    | 'loneliness_error'
    | 'friendship_update'
    | 'dont_leave'
    | 'fake_antivirus'
    | 'system_warning';
  headline: string;
  message: string;
  primaryLabel: string;
  secondaryLabel?: string;
  dodgeSecondary?: boolean;
  duplicateOnClose?: boolean;
}

export interface WindowState {
  id: string;
  appId: AppId;
  title: string;
  icon: IconKind;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
  minimized: boolean;
  isPopup?: boolean;
  hijacked?: boolean;
  props?: {
    folderPath?: string;
    fileId?: string;
    imageNodeId?: string;
    popup?: PopupPayload;
  };
}

export interface GhostTrail {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  title: string;
  createdAt: number;
}

export interface SaveData {
  unlockedEndings: EndingId[];
  sfxVolume: number;
  voiceVolume: number;
  reduceGlitch: boolean;
  locale: Locale;
  runsCompleted: number;
  lastEnding: EndingId | null;
  achievements: AchievementId[];
  wallpaper: WallpaperId;
  theme: ThemeId;
  nightmareMode: boolean;
  speedrunMode: boolean;
  bestTimeSeconds: number | null;
  ttsEnabled: boolean;
  playerColor: string | null;
  playerPromise: boolean | null;
}

export interface ContextMenuState {
  x: number;
  y: number;
  items: {
    label: string;
    disabled?: boolean;
    danger?: boolean;
    divider?: boolean;
    action?: () => void;
  }[];
}
