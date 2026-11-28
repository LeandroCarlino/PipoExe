import { AppId, GhostTrail, IconKind, PopupPayload, WindowState } from './types';

class WindowManager {
  private windows: WindowState[] = [];
  private ghosts: GhostTrail[] = [];
  private nextZ = 20;
  private listeners = new Set<() => void>();

  public subscribe(fn: () => void): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  private emit(): void {
    this.listeners.forEach((fn) => fn());
  }

  public getWindows(): WindowState[] {
    return this.windows;
  }

  public getGhosts(): GhostTrail[] {
    return this.ghosts;
  }

  public reset(): void {
    this.windows = [];
    this.ghosts = [];
    this.nextZ = 20;
    this.emit();
  }

  public openWindow(config: {
    id?: string;
    appId: AppId;
    title: string;
    icon: IconKind;
    width?: number;
    height?: number;
    x?: number;
    y?: number;
    isPopup?: boolean;
    props?: WindowState['props'];
    singleton?: boolean;
  }): WindowState {
    if (config.singleton) {
      const existing = this.windows.find((w) => w.appId === config.appId && !w.isPopup);
      if (existing) {
        const vw = typeof window !== 'undefined' ? window.innerWidth : 1024;
        const vh = typeof window !== 'undefined' ? window.innerHeight : 768;
        existing.x = Math.max(16, Math.min(vw - existing.width - 16, existing.x));
        existing.y = Math.max(14, Math.min(vh - existing.height - 48, existing.y));
        existing.minimized = false;
        existing.zIndex = ++this.nextZ;
        if (config.props) {
          existing.props = { ...existing.props, ...config.props };
        }
        if (config.title) existing.title = config.title;
        this.emit();
        return existing;
      }
    }

    const vw = typeof window !== 'undefined' ? window.innerWidth : 1024;
    const vh = typeof window !== 'undefined' ? window.innerHeight : 768;
    const compact = vw <= 1020 || vh <= 660;
    const maxW = vw - (compact ? 115 : 40);
    const maxH = vh - (compact ? 62 : 70);
    const width = Math.max(280, Math.min(config.width ?? 480, maxW));
    const height = Math.max(210, Math.min(config.height ?? 340, maxH));

    const offset = (this.windows.length % 5) * (compact ? 18 : 26);
    const baseStartX = compact ? 102 : 114;
    const baseStartY = compact ? 22 : 52;
    const defaultX = Math.max(16, Math.min(vw - width - 16, baseStartX + offset));
    const defaultY = Math.max(14, Math.min(vh - height - 48, baseStartY + offset));

    const win: WindowState = {
      id: config.id ?? `win_${config.appId}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      appId: config.appId,
      title: config.title,
      icon: config.icon,
      x: config.x ?? defaultX,
      y: config.y ?? defaultY,
      width,
      height,
      zIndex: ++this.nextZ,
      minimized: false,
      isPopup: config.isPopup ?? false,
      hijacked: false,
      props: config.props,
    };

    this.windows = [...this.windows, win];
    this.emit();
    return win;
  }

  public spawnPopup(popup: PopupPayload): WindowState {
    // Cap popups so screen stays challenging but playable
    const activePopups = this.windows.filter((w) => w.isPopup);
    if (activePopups.length >= 5) {
      this.closeWindow(activePopups[0].id);
    }

    const vw = typeof window !== 'undefined' ? window.innerWidth : 1024;
    const vh = typeof window !== 'undefined' ? window.innerHeight : 768;
    const width = 365;
    const height = 180;
    const x = Math.max(30, Math.floor(Math.random() * Math.max(60, vw - width - 60)));
    const y = Math.max(30, Math.floor(Math.random() * Math.max(60, vh - height - 90)));

    return this.openWindow({
      appId: 'popup',
      title: popup.headline,
      icon: 'warning',
      width,
      height,
      x,
      y,
      isPopup: true,
      props: { popup },
    });
  }

  public focusWindow(id: string): void {
    const win = this.windows.find((w) => w.id === id);
    if (!win) return;
    win.minimized = false;
    win.zIndex = ++this.nextZ;
    this.emit();
  }

  public minimizeWindow(id: string): void {
    const win = this.windows.find((w) => w.id === id);
    if (!win) return;
    win.minimized = true;
    this.emit();
  }

  public toggleMinimize(id: string): void {
    const win = this.windows.find((w) => w.id === id);
    if (!win) return;
    if (win.minimized) {
      win.minimized = false;
      win.zIndex = ++this.nextZ;
    } else {
      const topZ = Math.max(...this.windows.filter((w) => !w.minimized).map((w) => w.zIndex), 0);
      if (win.zIndex === topZ) {
        win.minimized = true;
      } else {
        win.zIndex = ++this.nextZ;
      }
    }
    this.emit();
  }

  public closeWindow(id: string): void {
    this.windows = this.windows.filter((w) => w.id !== id);
    this.emit();
  }

  public closeAllPopups(): void {
    this.windows = this.windows.filter((w) => !w.isPopup);
    this.emit();
  }

  public moveWindow(id: string, x: number, y: number, leaveGhost = false): void {
    const win = this.windows.find((w) => w.id === id);
    if (!win) return;

    if (leaveGhost) {
      const dx = Math.abs(x - win.x);
      const dy = Math.abs(y - win.y);
      if (dx + dy > 8) {
        this.addGhost(win);
      }
    }

    const vw = typeof window !== 'undefined' ? window.innerWidth : 1024;
    const vh = typeof window !== 'undefined' ? window.innerHeight : 768;
    // Allow slight off-screen edges for hijacking but always keep titlebar grabbable
    win.x = Math.max(-win.width + 110, Math.min(vw - 90, x));
    win.y = Math.max(0, Math.min(vh - 68, y));
    this.emit();
  }

  public setWindowHijacked(id: string, hijacked: boolean): void {
    const win = this.windows.find((w) => w.id === id);
    if (!win) return;
    win.hijacked = hijacked;
    this.emit();
  }

  public updateWindowProps(id: string, props: WindowState['props'], title?: string): void {
    const win = this.windows.find((w) => w.id === id);
    if (!win) return;
    win.props = { ...win.props, ...props };
    if (title) win.title = title;
    this.emit();
  }

  public localizeOpenWindowTitles(titles: {
    explorer: (path: string) => string;
    notepad: string;
    notepadFile: (name: string) => string;
    taskmgr: string;
    cmd: string;
    recycle: string;
    installer: string;
    mail: string;
    chat: string;
    mines: string;
    defrag: string;
    customize: string;
    browser?: string;
    quiz?: string;
    tapes?: string;
    paint?: string;
  }): void {
    this.windows = this.windows.map((w) => {
      if (w.appId === 'explorer') {
        return { ...w, title: titles.explorer(w.props?.folderPath ?? 'C:\\') };
      }
      if (w.appId === 'taskmgr') return { ...w, title: titles.taskmgr };
      if (w.appId === 'cmd') return { ...w, title: titles.cmd };
      if (w.appId === 'recycle') return { ...w, title: titles.recycle };
      if (w.appId === 'installer') return { ...w, title: titles.installer };
      if (w.appId === 'mail') return { ...w, title: titles.mail };
      if (w.appId === 'chat') return { ...w, title: titles.chat };
      if (w.appId === 'mines') return { ...w, title: titles.mines };
      if (w.appId === 'defrag') return { ...w, title: titles.defrag };
      if (w.appId === 'customize') return { ...w, title: titles.customize };
      if (w.appId === 'browser' && titles.browser) return { ...w, title: titles.browser };
      if (w.appId === 'quiz' && titles.quiz) return { ...w, title: titles.quiz };
      if (w.appId === 'tapes' && titles.tapes) return { ...w, title: titles.tapes };
      if (w.appId === 'paint' && titles.paint) return { ...w, title: titles.paint };
      if (w.appId === 'notepad' && !w.props?.fileId) return { ...w, title: titles.notepad };
      return w;
    });
    this.emit();
  }

  public dropWindowsWithGravity(): number {
    const vh = typeof window !== 'undefined' ? window.innerHeight : 768;
    let dropped = 0;
    this.windows.forEach((w) => {
      if (w.minimized || w.isPopup) return;
      const floorY = Math.max(24, vh - w.height - 42);
      if (w.y < floorY - 12) {
        this.addGhost(w);
        w.y = floorY;
        dropped += 1;
      }
    });
    if (dropped > 0) this.emit();
    return dropped;
  }

  public addGhost(win: WindowState): void {
    const now = Date.now();
    const ghost: GhostTrail = {
      id: `ghost_${now}_${Math.random().toString(36).slice(2, 6)}`,
      x: win.x,
      y: win.y,
      width: win.width,
      height: win.height,
      title: win.title,
      createdAt: now,
    };
    this.ghosts = [...this.ghosts.slice(-14), ghost];
    this.emit();

    window.setTimeout(() => {
      this.ghosts = this.ghosts.filter((g) => g.id !== ghost.id);
      this.emit();
    }, 420);
  }

  public getTopNonPopupWindow(): WindowState | undefined {
    const candidates = this.windows.filter((w) => !w.minimized && !w.isPopup);
    if (candidates.length === 0) return undefined;
    return candidates.reduce((best, cur) => (cur.zIndex > best.zIndex ? cur : best));
  }
}

export const windowManager = new WindowManager();
