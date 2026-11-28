import { getTranslations, TranslationPack } from '../i18n/translations';
import { getV3Translations, V3Pack } from '../i18n/translations_v3';
import { fileSystem, NG_PLUS_PASSWORDS } from '../os/FileSystem';
import {
  AchievementId,
  CoreFileKey,
  EndingId,
  GamePhase,
  Locale,
  SaveData,
  ThemeId,
  WallpaperId,
} from '../os/types';
import { windowManager } from '../os/WindowManager';
import { audioSynth } from './AudioSynth';
import { musicEngine } from './MusicEngine';
import { saveManager } from './SaveManager';
import { voiceEngine } from './VoiceEngine';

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
  // v2.0.0 additions
  activePassword: string;
  usedFreezeThisRun: boolean;
  defragCompleted: boolean;
  minesWon: boolean;
  loreEmailsRead: string[];
  coolPipoMode: boolean;
  pipoDancingUntil: number;
  screenFlippedUntil: number;
  achievementToast: AchievementId | null;
  y2kOpen: boolean;
  // v3.0.0 Commercial Edition
  act: 1 | 2 | 3;
  quizCompleted: boolean;
  tapeDecoded: boolean;
  paintDecoded: boolean;
  glassKnockTick: number;
}

function pickPasswordForRun(runsCompleted: number): string {
  if (runsCompleted <= 0) return 'AMIGO98';
  return NG_PLUS_PASSWORDS[runsCompleted % NG_PLUS_PASSWORDS.length];
}

class GameStateStore {
  private state: GameSnapshot;
  private listeners = new Set<() => void>();
  private alertTimer: number | null = null;
  private achTimer: number | null = null;
  private phase1Elapsed = 0;

  constructor() {
    const saved = saveManager.getData();
    const pw = pickPasswordForRun(saved.runsCompleted);
    audioSynth.setVolumes(saved.sfxVolume, saved.voiceVolume);
    fileSystem.setLocale(saved.locale);
    fileSystem.reset(pw);
    this.state = this.createInitialState(saved, pw);
  }

  private createInitialState(saved: SaveData, activePassword: string): GameSnapshot {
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
      activePassword,
      usedFreezeThisRun: false,
      defragCompleted: false,
      minesWon: false,
      loreEmailsRead: [],
      coolPipoMode: false,
      pipoDancingUntil: 0,
      screenFlippedUntil: 0,
      achievementToast: null,
      y2kOpen: false,
      act: 1,
      quizCompleted: false,
      tapeDecoded: false,
      paintDecoded: false,
      glassKnockTick: 0,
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

  public getLocale(): Locale {
    return this.state.saveData.locale;
  }

  public t(): TranslationPack {
    return getTranslations(this.state.saveData.locale);
  }

  public t3(): V3Pack {
    return getV3Translations(this.state.saveData.locale);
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

  public getFreezeDurationSeconds(): number {
    return this.state.saveData.nightmareMode ? 3.8 : 6.5;
  }

  public isCursorInverted(now = Date.now()): boolean {
    return (
      now < this.state.invertedCursorUntil && !this.isFrozen(now) && !this.state.paused
    );
  }

  public isScreenFlipped(now = Date.now()): boolean {
    return now < this.state.screenFlippedUntil && !this.state.saveData.reduceGlitch;
  }

  public isPipoDancing(now = Date.now()): boolean {
    return now < this.state.pipoDancingUntil;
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

  public unlockAchievement(id: AchievementId): void {
    const { saveData, isNew } = saveManager.unlockAchievement(id);
    if (!isNew) return;
    audioSynth.playAchievement();
    this.state = {
      ...this.state,
      saveData,
      achievementToast: id,
    };
    this.emit();
    if (this.achTimer) window.clearTimeout(this.achTimer);
    this.achTimer = window.setTimeout(() => {
      this.state = { ...this.state, achievementToast: null };
      this.emit();
    }, 4200);
  }

  public setDraggingNode(nodeId: string | null): void {
    this.state = { ...this.state, draggingNodeId: nodeId };
    this.emit();
  }

  public setStartMenuOpen(open: boolean): void {
    const pauseModalOpen = open ? false : this.state.pauseModalOpen;
    this.state = {
      ...this.state,
      startMenuOpen: open,
      pauseModalOpen,
      paused: open || pauseModalOpen || this.state.y2kOpen,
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
      paused: open || this.state.y2kOpen,
    };
    audioSynth.updateAmbience(
      this.state.controlPercent,
      this.state.pipoInstalled && !this.state.ending,
      this.isFrozen(),
      this.state.paused
    );
    this.emit();
  }

  public setY2kOpen(open: boolean): void {
    this.state = {
      ...this.state,
      y2kOpen: open,
      paused: open || this.state.pauseModalOpen || this.state.startMenuOpen,
    };
    if (open) {
      this.unlockAchievement('y2k_bug');
    }
    this.emit();
  }

  public togglePause(): void {
    if (this.state.y2kOpen) {
      this.setY2kOpen(false);
      return;
    }
    if (this.state.startMenuOpen) {
      this.setStartMenuOpen(false);
      return;
    }
    this.setPauseModalOpen(!this.state.pauseModalOpen);
  }

  public updateSettings(
    partial: Partial<{
      sfxVolume: number;
      voiceVolume: number;
      reduceGlitch: boolean;
      locale: Locale;
      wallpaper: WallpaperId;
      theme: ThemeId;
      nightmareMode: boolean;
      speedrunMode: boolean;
      ttsEnabled: boolean;
      playerColor: string | null;
      playerPromise: boolean | null;
    }>
  ): void {
    const prevLocale = this.state.saveData.locale;
    const updated = saveManager.updateSettings(partial);
    audioSynth.setVolumes(updated.sfxVolume, updated.voiceVolume);
    if (partial.locale && partial.locale !== prevLocale) {
      fileSystem.setLocale(partial.locale);
      const t = getTranslations(partial.locale);
      const t3 = getV3Translations(partial.locale);
      windowManager.localizeOpenWindowTitles({
        ...t.windows,
        ...t3.windows,
      });
    }
    this.state = { ...this.state, saveData: updated };
    this.emit();
  }

  public installPipo(): void {
    if (this.state.pipoInstalled) return;
    audioSynth.playStartup();
    this.phase1Elapsed = 0;
    const isNightmare = this.state.saveData.nightmareMode;
    this.state = {
      ...this.state,
      pipoInstalled: true,
      act: isNightmare ? 2 : 1,
      phase: isNightmare ? 'phase2_suspicious' : 'phase1_friendly',
      controlPercent: isNightmare ? 18 : 4,
    };
    this.emit();
  }

  public completeFriendshipQuiz(color: string, promise: boolean): void {
    const updated = saveManager.updateSettings({
      playerColor: color,
      playerPromise: promise,
    });
    const nextPhase: GamePhase =
      this.state.phase === 'phase1_friendly' ? 'phase2_suspicious' : this.state.phase;
    this.state = {
      ...this.state,
      saveData: updated,
      quizCompleted: true,
      act: Math.max(this.state.act, 2) as 1 | 2 | 3,
      phase: nextPhase,
      controlPercent: Math.max(this.state.controlPercent, 14),
    };
    this.unlockAchievement('quiz_friend');
    this.emit();
  }

  public markTapeDecoded(): void {
    if (this.state.tapeDecoded) return;
    this.state = { ...this.state, tapeDecoded: true };
    this.unlockAchievement('tape_decoder');
    this.emit();
  }

  public markPaintDecoded(): void {
    if (this.state.paintDecoded) return;
    const reduced = Math.max(0, this.state.controlPercent - 6);
    this.state = { ...this.state, paintDecoded: true, controlPercent: reduced };
    this.emit();
  }

  public triggerGlassKnock(): void {
    if (this.state.saveData.reduceGlitch) return;
    audioSynth.playWindowThud();
    this.state = {
      ...this.state,
      glassKnockTick: this.state.glassKnockTick + 1,
      shakeTick: this.state.shakeTick + 1,
      shakeIntensity: 'heavy',
    };
    this.emit();
  }

  public escalateToSuspicious(): boolean {
    if (!this.state.pipoInstalled || this.state.ending) return false;
    if (this.state.phase !== 'phase1_friendly') return false;
    this.state = {
      ...this.state,
      act: Math.max(this.state.act, 2) as 1 | 2 | 3,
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
    let nextAct: 1 | 2 | 3 = this.state.act;
    let nextControl = Math.max(0, this.state.controlPercent - 8);
    if (count === 1) {
      nextPhase = 'phase3_panic';
      nextAct = Math.max(nextAct, 2) as 1 | 2 | 3;
      nextControl = Math.max(nextControl, 30);
    } else if (count === 2) {
      nextPhase = 'phase4_boss';
      nextAct = 3;
      nextControl = Math.max(nextControl, 58);
    }

    this.state = {
      ...this.state,
      coreDeleted,
      act: nextAct,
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

    const secs = this.getFreezeDurationSeconds();
    audioSynth.playFreeze();
    this.state = {
      ...this.state,
      frozenUntil: now + secs * 1000,
      freezeCooldownUntil: now + 15000,
      invertedCursorUntil: 0,
      lastUnfrozenAnnounced: false,
      usedFreezeThisRun: true,
    };
    this.showSystemAlert(this.t().alerts.pipoFrozen(secs.toFixed(1)));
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

  public markEmailRead(emailId: string): void {
    if (emailId === 'mail_pipo_forged') return;
    if (this.state.loreEmailsRead.includes(emailId)) return;
    const next = [...this.state.loreEmailsRead, emailId];
    this.state = { ...this.state, loreEmailsRead: next };
    this.emit();
    if (next.length >= 4) {
      this.unlockAchievement('read_lore');
    }
  }

  public onMinesweeperWon(): void {
    audioSynth.playPopup();
    const reduced = Math.max(0, this.state.controlPercent - 20);
    this.state = {
      ...this.state,
      minesWon: true,
      controlPercent: reduced,
    };
    this.showSystemAlert(this.t().alerts.minesWonAlert);
    this.unlockAchievement('mines_winner');
    this.emit();
  }

  public onDefragSectorCleared(): void {
    const reduced = Math.max(0, this.state.controlPercent - 2);
    this.state = { ...this.state, controlPercent: reduced };
    this.emit();
  }

  public onDefragCompleted(): void {
    audioSynth.playAchievement();
    const reduced = Math.max(0, this.state.controlPercent - 12);
    this.state = {
      ...this.state,
      defragCompleted: true,
      controlPercent: reduced,
    };
    this.showSystemAlert(this.t().alerts.defragDoneAlert, 4800);
    this.emit();
  }

  public activateKonamiCoolMode(): void {
    audioSynth.playCoolSynth();
    this.state = { ...this.state, coolPipoMode: true };
    this.showSystemAlert(this.t().alerts.konamiAlert);
    this.unlockAchievement('konami_cool');
    this.emit();
  }

  public triggerPipoDance(durationMs = 4200): void {
    audioSynth.playCoolSynth();
    this.state = { ...this.state, pipoDancingUntil: Date.now() + durationMs };
    this.emit();
  }

  public triggerScreenFlip(durationMs = 3200): void {
    if (this.state.saveData.reduceGlitch) return;
    audioSynth.playHijack();
    this.state = { ...this.state, screenFlippedUntil: Date.now() + durationMs };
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

  private finalizeEnding(
    ending: EndingId,
    phase: GamePhase,
    controlPercent: number
  ): void {
    if (this.state.ending) return;
    windowManager.closeAllPopups();
    const saveData = saveManager.recordEnding(ending, this.state.elapsedSeconds);
    this.state = {
      ...this.state,
      phase,
      ending,
      controlPercent,
      invertedCursorUntil: 0,
      screenFlippedUntil: 0,
      paused: false,
      startMenuOpen: false,
      pauseModalOpen: false,
      saveData,
    };
    audioSynth.updateAmbience(0, false, false, true);
    this.emit();

    // Check ending-based achievements
    if (ending !== 'bad') {
      this.unlockAchievement('first_win');
      if (!this.state.usedFreezeThisRun && this.state.pipoInstalled) {
        this.unlockAchievement('no_freeze');
      }
      if (saveData.nightmareMode) {
        this.unlockAchievement('nightmare_survivor');
      }
    }
    if (saveData.unlockedEndings.length >= 6) {
      this.unlockAchievement('all_endings');
    }
  }

  public triggerGoodEnding(): void {
    if (this.state.ending) return;
    audioSynth.playGoodEnding();
    this.finalizeEnding('good', 'ending_good', 0);
  }

  public triggerBadEnding(): void {
    if (this.state.ending) return;
    audioSynth.playBsod();
    this.state = {
      ...this.state,
      shakeTick: this.state.shakeTick + 1,
      shakeIntensity: 'heavy',
    };
    this.finalizeEnding('bad', 'ending_bad', 100);
  }

  public triggerSecretEnding(): void {
    if (this.state.ending) return;
    audioSynth.playSecretEnding();
    this.finalizeEnding('secret', 'ending_secret', 0);
  }

  public triggerFloppyEnding(): void {
    if (this.state.ending) return;
    audioSynth.playSecretEnding();
    this.finalizeEnding('floppy', 'ending_floppy', 0);
  }

  public triggerFormatEnding(): void {
    if (this.state.ending) return;
    audioSynth.playGoodEnding();
    this.finalizeEnding('format', 'ending_format', 0);
  }

  public triggerRepairEnding(): void {
    if (this.state.ending) return;
    audioSynth.playSecretEnding();
    this.finalizeEnding('repair', 'ending_repair', 0);
  }

  public resetGame(): void {
    voiceEngine.stop();
    const saved = saveManager.getData();
    const pw = pickPasswordForRun(saved.runsCompleted);
    fileSystem.setLocale(saved.locale);
    fileSystem.reset(pw);
    windowManager.reset();
    this.phase1Elapsed = 0;
    this.state = this.createInitialState(saved, pw);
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
    musicEngine.tick(
      this.state.act,
      this.state.pipoInstalled && !this.state.ending,
      frozen,
      this.state.paused,
      this.state.saveData.sfxVolume
    );

    if (!this.state.pipoInstalled) {
      return { justUnfroze, autoEscalated };
    }

    const nextElapsed = this.state.elapsedSeconds + dtSeconds;
    let nextPhase = this.state.phase;
    let nextControl = this.state.controlPercent;

    if (nextPhase === 'phase1_friendly') {
      this.phase1Elapsed += dtSeconds;
      nextControl = Math.min(9, nextControl + dtSeconds * 0.14);
      // Do not auto-escalate while player is still bonding in Act I Quiz
      const quizOpen = windowManager
        .getWindows()
        .some((w) => w.appId === 'quiz' && !w.minimized);
      if (this.phase1Elapsed >= 45 && !quizOpen) {
        nextPhase = 'phase2_suspicious';
        nextControl = Math.max(nextControl, 14);
        autoEscalated = true;
      }
    } else if (!frozen) {
      const clones = fileSystem.getActiveClonesCount();
      const popups = windowManager.getWindows().filter((w) => w.isPopup).length;

      let baseRate = 0.4;
      if (nextPhase === 'phase2_suspicious') baseRate = 0.4;
      if (nextPhase === 'phase3_panic') baseRate = 0.68;
      if (nextPhase === 'phase4_boss') baseRate = 1.0;

      const nightmareMult = this.state.saveData.nightmareMode ? 1.45 : 1.0;
      const extra = clones * 0.22 + popups * 0.13;
      nextControl = Math.min(100, nextControl + (baseRate * nightmareMult + extra) * dtSeconds);

      if (nextPhase === 'phase2_suspicious' && nextControl >= 48) {
        nextPhase = 'phase3_panic';
      } else if (nextPhase === 'phase3_panic' && nextControl >= 78) {
        nextPhase = 'phase4_boss';
      }
    }

    const nextAct: 1 | 2 | 3 =
      nextPhase === 'phase4_boss' || nextControl >= 75
        ? 3
        : nextPhase !== 'phase1_friendly'
        ? (Math.max(this.state.act, 2) as 1 | 2 | 3)
        : 1;

    this.state = {
      ...this.state,
      elapsedSeconds: nextElapsed,
      act: nextAct,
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
