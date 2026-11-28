export type Locale = 'es' | 'en' | 'pt-BR';

export type AppId =
  | 'explorer'
  | 'notepad'
  | 'taskmgr'
  | 'cmd'
  | 'recycle'
  | 'popup'
  | 'installer';

export type EndingId = 'good' | 'bad' | 'secret';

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
  | 'ending_secret';

export type CoreFileKey = 'corazon' | 'memoria' | 'voz';

export type FileNodeType =
  | 'folder'
  | 'text'
  | 'core'
  | 'clone'
  | 'executable'
  | 'system'
  | 'secret';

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
  | 'warning';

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
