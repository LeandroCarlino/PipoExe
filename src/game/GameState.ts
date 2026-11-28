import { getTranslations, TranslationPack } from '../i18n/translations';
import { fileSystem } from '../os/FileSystem';
import { CoreFileKey, EndingId, GamePhase, Locale, SaveData } from '../os/types';
import { windowManager } from '../os/WindowManager';
import { audioSynth } from './AudioSynth';
import { saveManager } from './SaveManager';

export interface GameSnapshot {
  phase: GamePhase;
  pipoInstalled: boolean;
  controlPercent: number;
  coreDeleted: Record<CoreFileKey, boolean>;
  frozenUntil: number;
  freezeCooldownUntil: number;
  invertedCursorUntil: number;
  shakeTick: number;
  shakeIntensity: 'light' | 'heavy';
  paused: boolean;
  startMenuOpen: boolean;
  pauseModalOpen: boolean;
  ending: EndingId | null;
  saveData: SaveData;
  draggingNodeId: string | null;
  elapsedSeconds: number;
  systemAlert: string | null;
  lastUnfrozenAnnounced: boolean;
  docsExplored: boolean;
  fakeShutdownStage: 'none' | 'shutting_down' | 'prank';
  fakeShutdownUsed: boolean;
}

class GameStateStore {
  private state: GameSnapshot;
  private listeners = new Set<() => void>();
  private alertTimer: number | null = null;
  private phase1Elapsed = 0;

  constructor() {
    const saved = saveManager.getData();
    audioSynth.setVolumes(saved.sfxVolume, saved.voiceVolume);
    fileSystem.setLocale(saved.locale);
    this.state = this.createInitialState(saved);
  }

  private createInitialState(saved: SaveData): GameSnapshot {
    return {
      phase: 'desktop_idle',
      pipoInstalled: false,
      controlPercent: 0,
      coreDeleted: { corazon: false, memoria: false, voz: false },
      frozenUntil: 0,
      freezeCooldownUntil: 0,
      invertedCursorUntil: 0,
      shakeTick: 0,
      shakeIntensity: 'light',
      paused: false,
      startMenuOpen: false,
      pauseModalOpen: false,
      ending: null,
      saveData: saved,
      draggingNodeId: null,
      elapsedSeconds: 0,
      systemAlert: null,
      lastUnfrozenAnnounced: true,
      docsExplored: false,
      fakeShutdownStage: 'none',
      fakeShutdownUsed: false,
    };
  }

  public subscribe(fn: () => void): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  private emit(): void {
    this.listeners.forEach((fn) => fn());
  }

  public getState(): GameSnapshot {
    return this.state;
  }

  public isFrozen(now = Date.now()): boolean {
    return now < this.state.frozenUntil;
  }

  public getFreezeRemainingMs(now = Date.now()): number {
    return Math.max(0, this.state.frozenUntil - now);
  }

  public getFreezeCooldownMs(now = Date.now()): number {
    return Math.max(0, this.state.freezeCooldownUntil - now);
  }

  public isCursorInverted(now = Date.now()): boolean {
    return now < this.state.invertedCursorUntil && !this.isFrozen(now) && !this.state.paused;
  }

  public getDeletedCoresCount(): number {
    const { corazon, memoria, voz } = this.state.coreDeleted;
    return Number(corazon) + Number(memoria) + Number(voz);
  }

  public showSystemAlert(msg: string, durationMs = 3600): void {
    this.state = { ...this.state, systemAlert: msg };
    this.emit();
    if (this.alertTimer) window.clearTimeout(this.alertTimer);
    this.alertTimer = window.setTimeout(() => {
      this.state = { ...this.state, systemAlert: null };
      this.emit();
    }, durationMs);
  }

  public setDraggingNode(nodeId: string | null): void {
    this.state = { ...this.state, draggingNodeId: nodeId };
    this.emit();
  }

  public getLocale(): Locale {
    return this.state.saveData.locale;
  }

  public t(): TranslationPack {
    return getTranslations(this.state.saveData.locale);
  }

  public setStartMenuOpen(open: boolean): void {
    const pauseModalOpen = open ? false : this.state.pauseModalOpen;
    this.state = {
      ...this.state,
      startMenuOpen: open,
      pauseModalOpen,
      paused: open || pauseModalOpen,
    };
    audioSynth.updateAmbience(
      this.state.controlPercent,
      this.state.pipoInstalled && !this.state.ending,
      this.isFrozen(),
      this.state.paused
    );
    this.emit();
  }

  public setPauseModalOpen(open: boolean): void {
    this.state = {
      ...this.state,
      pauseModalOpen: open,
      startMenuOpen: false,
      paused: open,
    };
    audioSynth.updateAmbience(
      this.state.controlPercent,
      this.state.pipoInstalled && !this.state.ending,
      this.isFrozen(),
      this.state.paused
    );
    this.emit();
  }

  public togglePause(): void {
    if (this.state.startMenuOpen) {
      this.setStartMenuOpen(false);
      return;
    }
    this.setPauseModalOpen(!this.state.pauseModalOpen);
  }

  public updateSettings(
    partial: Partial<Pick<SaveData, 'sfxVolume' | 'voiceVolume' | 'reduceGlitch' | 'locale'>>
  ): void {
    const prevLocale = this.state.saveData.locale;
    const updated = saveManager.updateSettings(partial);
    audioSynth.setVolumes(updated.sfxVolume, updated.voiceVolume);
    if (partial.locale && partial.locale !== prevLocale) {
      fileSystem.setLocale(partial.locale);
      const t = getTranslations(partial.locale);
      windowManager.localizeOpenWindowTitles(t.windows);
    }
    this.state = { ...this.state, saveData: updated };
    this.emit();
  }

  public installPipo(): void {
    if (this.state.pipoInstalled) return;
    audioSynth.playStartup();
    this.phase1Elapsed = 0;
    this.state = {
      ...this.state,
      pipoInstalled: true,
      phase: 'phase1_friendly',
      controlPercent: 4,
    };
    this.emit();
  }

  public escalateToSuspicious(): boolean {
    if (!this.state.pipoInstalled || this.state.ending) return false;
    if (this.state.phase !== 'phase1_friendly') return false;
    this.state = {
      ...this.state,
      phase: 'phase2_suspicious',
      controlPercent: Math.max(this.state.controlPercent, 14),
    };
    this.emit();
    return true;
  }

  public addControl(delta: number): void {
    if (!this.state.pipoInstalled || this.state.ending) return;
    const next = Math.max(0, Math.min(100, this.state.controlPercent + delta));
    let nextPhase = this.state.phase;
    if (nextPhase === 'phase2_suspicious' && next >= 46) {
      nextPhase = 'phase3_panic';
    } else if (nextPhase === 'phase3_panic' && next >= 76) {
      nextPhase = 'phase4_boss';
    }
    this.state = { ...this.state, controlPercent: next, phase: nextPhase };
    this.emit();
    if (next >= 100) {
      this.triggerBadEnding();
    }
  }

  public onCoreFileDeleted(coreKey: CoreFileKey): number {
    if (this.state.coreDeleted[coreKey] || this.state.ending) {
      return this.getDeletedCoresCount();
    }

    const coreDeleted = { ...this.state.coreDeleted, [coreKey]: true };
    const count =
      Number(coreDeleted.corazon) +
      Number(coreDeleted.memoria) +
      Number(coreDeleted.voz);

    audioSynth.playDeleteCore();

    let nextPhase: GamePhase = this.state.phase;
    let nextControl = Math.max(0, this.state.controlPercent - 8);
    if (count === 1) {
      nextPhase = 'phase3_panic';
      nextControl = Math.max(nextControl, 30);
    } else if (count === 2) {
      nextPhase = 'phase4_boss';
      nextControl = Math.max(nextControl, 58);
    }

    this.state = {
      ...this.state,
      coreDeleted,
      phase: nextPhase,
      controlPercent: nextControl,
      shakeTick: this.state.shakeTick + 1,
      shakeIntensity: 'heavy',
    };
    this.emit();

    if (count >= 3) {
      window.setTimeout(() => {
        this.triggerGoodEnding();
      }, 950);
    }

    return count;
  }

  public onCloneTrashed(): void {
    audioSynth.playTrashCrush();
    const reduced = Math.max(6, this.state.controlPercent - 7);
    this.state = { ...this.state, controlPercent: reduced };
    this.showSystemAlert(this.t().alerts.cloneTrashed);
    this.emit();
  }

  public freezePipo(): boolean {
    const now = Date.now();
    if (!this.state.pipoInstalled || this.state.ending) return false;
    if (now < this.state.freezeCooldownUntil) return false;

    audioSynth.playFreeze();
    this.state = {
      ...this.state,
      frozenUntil: now + 6500,
      freezeCooldownUntil: now + 15000,
      invertedCursorUntil: 0,
      lastUnfrozenAnnounced: false,
    };
    this.showSystemAlert(this.t().alerts.pipoFrozen);
    this.emit();
    return true;
  }

  public triggerInvertedCursor(durationMs = 4200): void {
    const now = Date.now();
    if (this.isFrozen(now) || this.state.paused || this.state.ending) return;
    audioSynth.playError();
    this.state = {
      ...this.state,
      invertedCursorUntil: now + durationMs,
      shakeTick: this.state.shakeTick + 1,
      shakeIntensity: 'light',
    };
    this.showSystemAlert(this.t().alerts.cursorInverted, durationMs);
    this.emit();
  }

  public markDocsExplored(): void {
    if (this.state.docsExplored) return;
    this.state = { ...this.state, docsExplored: true };
    this.emit();
  }

  public triggerFakeShutdown(): boolean {
    if (
      this.state.fakeShutdownUsed ||
      this.state.saveData.reduceGlitch ||
      this.isFrozen() ||
      this.state.paused ||
      this.state.ending
    ) {
      return false;
    }

    audioSynth.playError();
    this.state = {
      ...this.state,
      fakeShutdownUsed: true,
      fakeShutdownStage: 'shutting_down',
    };
    this.emit();

    window.setTimeout(() => {
      if (this.state.ending) return;
      audioSynth.playHijack();
      this.state = {
        ...this.state,
        fakeShutdownStage: 'prank',
        shakeTick: this.state.shakeTick + 1,
        shakeIntensity: 'heavy',
      };
      this.emit();

      window.setTimeout(() => {
        this.state = { ...this.state, fakeShutdownStage: 'none' };
        this.emit();
      }, 950);
    }, 850);

    return true;
  }

  public triggerScreenShake(intensity: 'light' | 'heavy' = 'light'): void {
    this.state = {
      ...this.state,
      shakeTick: this.state.shakeTick + 1,
      shakeIntensity: intensity,
    };
    this.emit();
  }

  public triggerGoodEnding(): void {
    if (this.state.ending) return;
    windowManager.closeAllPopups();
    audioSynth.playGoodEnding();
    const saveData = saveManager.unlockEnding('good');
    this.state = {
      ...this.state,
      phase: 'ending_good',
      ending: 'good',
      controlPercent: 0,
      invertedCursorUntil: 0,
      paused: false,
      startMenuOpen: false,
      pauseModalOpen: false,
      saveData,
    };
    audioSynth.updateAmbience(0, false, false, true);
    this.emit();
  }

  public triggerBadEnding(): void {
    if (this.state.ending) return;
    windowManager.closeAllPopups();
    audioSynth.playBsod();
    const saveData = saveManager.unlockEnding('bad');
    this.state = {
      ...this.state,
      phase: 'ending_bad',
      ending: 'bad',
      controlPercent: 100,
      invertedCursorUntil: 0,
      paused: false,
      startMenuOpen: false,
      pauseModalOpen: false,
      shakeTick: this.state.shakeTick + 1,
      shakeIntensity: 'heavy',
      saveData,
    };
    audioSynth.updateAmbience(0, false, false, true);
    this.emit();
  }

  public triggerSecretEnding(): void {
    if (this.state.ending) return;
    windowManager.closeAllPopups();
    audioSynth.playSecretEnding();
    const saveData = saveManager.unlockEnding('secret');
    this.state = {
      ...this.state,
      phase: 'ending_secret',
      ending: 'secret',
      controlPercent: 0,
      invertedCursorUntil: 0,
      paused: false,
      startMenuOpen: false,
      pauseModalOpen: false,
      saveData,
    };
    audioSynth.updateAmbience(0, false, false, true);
    this.emit();
  }

  public resetGame(): void {
    const saved = saveManager.getData();
    fileSystem.setLocale(saved.locale);
    fileSystem.reset();
    windowManager.reset();
    this.phase1Elapsed = 0;
    this.state = this.createInitialState(saved);
    audioSynth.updateAmbience(0, false, false, true);
    this.emit();
  }

  public tick(dtSeconds: number): { justUnfroze: boolean; autoEscalated: boolean } {
    const now = Date.now();
    let justUnfroze = false;
    let autoEscalated = false;

    if (this.state.paused || this.state.ending) {
      audioSynth.updateAmbience(this.state.controlPercent, false, false, true);
      return { justUnfroze, autoEscalated };
    }

    const frozen = this.isFrozen(now);

    if (!frozen && !this.state.lastUnfrozenAnnounced && this.state.frozenUntil > 0) {
      justUnfroze = true;
      audioSynth.playUnfreeze();
      this.state = { ...this.state, lastUnfrozenAnnounced: true };
    }

    audioSynth.updateAmbience(
      this.state.controlPercent,
      this.state.pipoInstalled,
      frozen,
      false
    );

    if (!this.state.pipoInstalled) {
      return { justUnfroze, autoEscalated };
    }

    let nextElapsed = this.state.elapsedSeconds + dtSeconds;
    let nextPhase = this.state.phase;
    let nextControl = this.state.controlPercent;

    if (nextPhase === 'phase1_friendly') {
      this.phase1Elapsed += dtSeconds;
      nextControl = Math.min(9, nextControl + dtSeconds * 0.14);
      // Gentle transition after ~32s if player hasn't provoked Pipo yet
      if (this.phase1Elapsed >= 32) {
        nextPhase = 'phase2_suspicious';
        nextControl = Math.max(nextControl, 14);
        autoEscalated = true;
      }
    } else if (!frozen) {
      const clones = fileSystem.getActiveClonesCount();
      const popups = windowManager.getWindows().filter((w) => w.isPopup).length;

      let baseRate = 0.42;
      if (nextPhase === 'phase2_suspicious') baseRate = 0.42;
      if (nextPhase === 'phase3_panic') baseRate = 0.72;
      if (nextPhase === 'phase4_boss') baseRate = 1.05;

      const extra = clones * 0.24 + popups * 0.14;
      nextControl = Math.min(100, nextControl + (baseRate + extra) * dtSeconds);

      if (nextPhase === 'phase2_suspicious' && nextControl >= 48) {
        nextPhase = 'phase3_panic';
      } else if (nextPhase === 'phase3_panic' && nextControl >= 78) {
        nextPhase = 'phase4_boss';
      }
    }

    this.state = {
      ...this.state,
      elapsedSeconds: nextElapsed,
      phase: nextPhase,
      controlPercent: nextControl,
    };
    this.emit();

    if (nextControl >= 100) {
      this.triggerBadEnding();
    }

    return { justUnfroze, autoEscalated };
  }
}

export const gameState = new GameStateStore();
