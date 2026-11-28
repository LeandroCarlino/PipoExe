import { fileSystem } from '../os/FileSystem';
import { CoreFileKey, PipoMood } from '../os/types';
import { windowManager } from '../os/WindowManager';
import { audioSynth } from './AudioSynth';
import { gameState } from './GameState';
import { voiceEngine } from './VoiceEngine';

export interface RogueCursorState {
  active: boolean;
  x: number;
  y: number;
  label: string;
}

export interface PipoSnapshot {
  visible: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  mood: PipoMood;
  facing: 'left' | 'right';
  dialogue: string;
  displayedText: string;
  showBubble: boolean;
  hijackingWindowId: string | null;
  bobOffset: number;
  isTalking: boolean;
  rogueCursor: RogueCursorState;
}

class PipoAIController {
  private state: PipoSnapshot = {
    visible: false,
    x: 520,
    y: 260,
    vx: 0,
    vy: 0,
    mood: 'happy',
    facing: 'left',
    dialogue: '',
    displayedText: '',
    showBubble: false,
    hijackingWindowId: null,
    bobOffset: 0,
    isTalking: false,
    rogueCursor: { active: false, x: -100, y: -100, label: 'PIPO_MOUSE' },
  };

  private targetX = 520;
  private targetY = 260;
  private dialogueUntil = 0;
  private typewriterIndex = 0;
  private lastTypewriterTime = 0;
  private nextAttackAt = 0;
  private nextInvertAt = 0;
  private nextRogueAt = 0;
  private nextWanderAt = 0;
  private hijackEndAt = 0;
  private hijackTargetX = 0;
  private hijackTargetY = 0;
  private rogueTargetWinId: string | null = null;
  private rogueTargetX = 0;
  private rogueTargetY = 0;
  private sabotageCount = 0;
  private listeners = new Set<() => void>();

  public subscribe(fn: () => void): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  private emit(): void {
    this.listeners.forEach((fn) => fn());
  }

  public getState(): PipoSnapshot {
    return this.state;
  }

  public reset(): void {
    const vw = typeof window !== 'undefined' ? window.innerWidth : 1024;
    const vh = typeof window !== 'undefined' ? window.innerHeight : 768;
    this.targetX = Math.max(180, vw - 220);
    this.targetY = Math.max(120, vh - 210);
    this.dialogueUntil = 0;
    this.typewriterIndex = 0;
    this.nextAttackAt = 0;
    this.nextInvertAt = 0;
    this.nextRogueAt = 0;
    this.nextWanderAt = 0;
    this.hijackEndAt = 0;
    this.rogueTargetWinId = null;
    this.sabotageCount = 0;
    this.state = {
      visible: false,
      x: this.targetX,
      y: this.targetY,
      vx: 0,
      vy: 0,
      mood: 'happy',
      facing: 'left',
      dialogue: '',
      displayedText: '',
      showBubble: false,
      hijackingWindowId: null,
      bobOffset: 0,
      isTalking: false,
      rogueCursor: { active: false, x: -100, y: -100, label: 'PIPO_MOUSE' },
    };
    this.emit();
  }

  public activate(): void {
    const vw = typeof window !== 'undefined' ? window.innerWidth : 1024;
    const vh = typeof window !== 'undefined' ? window.innerHeight : 768;
    const startX = Math.max(200, vw - 210);
    const startY = Math.max(120, vh - 215);
    this.targetX = startX;
    this.targetY = startY;

    const gs = gameState.getState();
    const isNightmare = gs.saveData.nightmareMode;
    this.nextAttackAt = Date.now() + (isNightmare ? 4500 : 9000);
    this.nextInvertAt = Date.now() + 25000;
    this.nextRogueAt = Date.now() + 17000;
    this.nextWanderAt = Date.now() + 4500;

    let greeting = gameState.t().pipo.greeting;
    let initialMood: PipoMood = 'happy';

    // New Game+ Meta-memory
    if (gs.saveData.runsCompleted > 0 && gs.saveData.lastEnding) {
      greeting = gameState.t().pipo.ngGreetings[gs.saveData.lastEnding] ?? greeting;
      if (gs.saveData.lastEnding === 'good' || gs.saveData.lastEnding === 'format') {
        initialMood = 'confused';
      } else if (
        gs.saveData.lastEnding === 'secret' ||
        gs.saveData.lastEnding === 'repair'
      ) {
        initialMood = 'love';
      }
    }

    if (isNightmare) {
      initialMood = 'angry';
    }

    this.state = {
      ...this.state,
      visible: true,
      x: startX,
      y: startY,
      mood: initialMood,
    };
    this.say(greeting, initialMood, 7800);
    voiceEngine.speak(greeting, {
      locale: gs.saveData.locale,
      mood: initialMood,
      volume: gs.saveData.voiceVolume,
      enabled: gs.saveData.ttsEnabled,
      force: true,
    });

    // In Act I (normal mode), gently open Pipo's Friendship Quiz so player bonds first
    if (!isNightmare && !gs.quizCompleted) {
      window.setTimeout(() => {
        const cur = gameState.getState();
        if (cur.pipoInstalled && !cur.ending && !cur.quizCompleted) {
          windowManager.openWindow({
            appId: 'quiz',
            title: gameState.t3().windows.quiz,
            icon: 'quiz',
            width: 390,
            height: 315,
            singleton: true,
          });
        }
      }, 2800);
    }
  }

  public say(text: string, mood?: PipoMood, durationMs = 5600): void {
    const now = Date.now();
    this.typewriterIndex = 0;
    this.lastTypewriterTime = now;
    this.dialogueUntil = now + durationMs;
    this.state = {
      ...this.state,
      mood: mood ?? this.state.mood,
      dialogue: text,
      displayedText: '',
      showBubble: true,
      isTalking: true,
    };
    this.emit();
  }

  public onPipoClicked(): void {
    const gs = gameState.getState();
    const p = gameState.t().pipo;
    if (gameState.isFrozen()) {
      this.say(p.frozenClick, 'frozen', 3200);
      return;
    }

    if (gs.phase === 'phase1_friendly') {
      const lines = p.phase1Clicks;
      this.say(lines[Math.floor(Math.random() * lines.length)], 'happy', 5200);
      this.jumpAway(120);
    } else if (gs.phase === 'phase2_suspicious') {
      this.say(p.phase2Click, 'confused', 4800);
      this.jumpAway(180);
    } else if (gs.phase === 'phase3_panic') {
      this.say(p.phase3Click, 'angry', 4600);
      this.jumpAway(240);
      gameState.triggerScreenShake('light');
    } else {
      this.say(p.phase4Click, 'glitch', 4600);
      this.jumpAway(280);
      gameState.triggerScreenShake('heavy');
    }
  }

  public onTryUninstallOrClose(): void {
    const p = gameState.t().pipo;
    const escalated = gameState.escalateToSuspicious();
    if (escalated) {
      audioSynth.playError();
      gameState.triggerScreenShake('light');
      this.say(p.tryUninstallFirst, 'confused', 6500);
      this.nextAttackAt = Date.now() + 4500;
    } else {
      this.say(p.tryUninstallAgain, 'sad', 4800);
    }
  }

  public onFolderOpened(folderPath: string): void {
    const gs = gameState.getState();
    const p = gameState.t().pipo;
    if (!gs.pipoInstalled || gs.ending || gameState.isFrozen()) return;

    if (folderPath === 'C:\\Mis Documentos') {
      gameState.markDocsExplored();
      if (gs.phase === 'phase1_friendly') {
        gameState.escalateToSuspicious();
        this.say(p.folderDocs, 'confused', 6000);
        this.nextAttackAt = Date.now() + 5000;
      }
    } else if (folderPath === 'C:\\Mis Documentos\\Respaldo') {
      gameState.escalateToSuspicious();
      if (!gs.coreDeleted.corazon) {
        this.say(p.folderBackup, 'sad', 5600);
      }
    } else if (folderPath === 'C:\\Sistema') {
      gameState.escalateToSuspicious();
      if (fileSystem.isSystemUnlocked()) {
        this.say(p.folderSystemUnlocked, 'angry', 5600);
        gameState.triggerScreenShake('light');
      } else {
        this.say(p.folderSystemLocked, 'happy', 4500);
      }
    }
  }

  public onFileOpened(fileId: string): void {
    const gs = gameState.getState();
    const p = gameState.t().pipo;
    if (!gs.pipoInstalled || gs.ending) return;

    if (fileId === 'file_abrazo') {
      this.say(p.fileAbrazo, 'sad', 6500);
      return;
    }

    if (gameState.isFrozen()) return;

    if (fileId === 'file_diario' || fileId === 'file_notas') {
      gameState.markDocsExplored();
      gameState.escalateToSuspicious();
      this.say(p.fileNotes, 'angry', 5500);
      window.setTimeout(() => {
        if (
          !gameState.isFrozen() &&
          !gameState.getState().paused &&
          !gameState.getState().ending
        ) {
          const lines = gameState.t().pipo.notepadSabotageLines;
          const line = lines[this.sabotageCount % lines.length];
          this.sabotageCount += 1;
          if (fileSystem.sabotageNotepadFile(fileId, line)) {
            audioSynth.playKeyType();
            audioSynth.playError();
          }
        }
      }, 2400);
    }
  }

  public onImageOpened(imageId: string): void {
    const gs = gameState.getState();
    if (!gs.pipoInstalled || gs.ending || gameState.isFrozen()) return;
    const p = gameState.t().pipo;
    if (imageId === 'img_diagrama') {
      gameState.escalateToSuspicious();
      this.say(p.imageDiagramReaction, 'angry', 5000);
    } else if (imageId === 'img_dibujo') {
      this.say(p.imageDrawingReaction, 'love', 4800);
    } else {
      this.say(p.imagePhotoReaction, 'happy', 4500);
    }
  }

  public onMailOpened(): void {
    const gs = gameState.getState();
    if (!gs.pipoInstalled || gs.ending || gameState.isFrozen()) return;
    gameState.markDocsExplored();
    if (gs.phase !== 'phase1_friendly') {
      this.say(gameState.t().pipo.mailOpened, 'confused', 4800);
    }
  }

  public onChatConnected(): void {
    const gs = gameState.getState();
    if (!gs.pipoInstalled || gs.ending || gameState.isFrozen()) return;
    gameState.escalateToSuspicious();
    this.say(gameState.t().pipo.chatConnected, 'angry', 5000);
  }

  public onCustomizeChanged(wpName: string): void {
    const gs = gameState.getState();
    if (!gs.pipoInstalled || gs.ending || gameState.isFrozen()) return;
    this.say(gameState.t().customize.pipoReact(wpName), 'happy', 4200);
  }

  public onQuizCompleted(color: string, promise: boolean): void {
    const q = gameState.t3().quiz;
    this.say(promise ? q.pipoPromiseYes(color) : q.pipoPromiseNo(color), promise ? 'love' : 'confused', 6000);
  }

  public onBrowserOpened(): void {
    const gs = gameState.getState();
    if (!gs.pipoInstalled || gs.ending || gameState.isFrozen()) return;
    if (gs.phase === 'phase1_friendly') {
      this.say(gameState.t3().pipoExtras.browserOpenedFriendly, 'happy', 4500);
    } else {
      this.say(gameState.t3().pipoExtras.browserOpenedHostile, 'confused', 4800);
    }
  }

  public onTapeDecoded(): void {
    const gs = gameState.getState();
    if (!gs.pipoInstalled || gs.ending || gameState.isFrozen()) return;
    this.say(gameState.t3().pipoExtras.tapeDecodedSay, 'angry', 5200);
  }

  public onPaintShown(): void {
    const gs = gameState.getState();
    if (!gs.pipoInstalled || gs.ending || gameState.isFrozen()) return;
    this.say(gameState.t3().pipoExtras.paintShownSay, 'love', 4600);
  }

  public onKonamiCode(): void {
    const gs = gameState.getState();
    if (!gs.pipoInstalled) {
      gameState.installPipo();
      this.activate();
    }
    gameState.activateKonamiCoolMode();
    this.say(gameState.t().pipo.konamiSay, 'happy', 5500);
  }

  public onCoreDeleted(coreKey: CoreFileKey, deletedCount: number): void {
    const p = gameState.t().pipo;
    const gs = gameState.getState();
    const speakLine = (line: string, mood: PipoMood) => {
      this.say(line, mood, 6200);
      voiceEngine.speak(line, {
        locale: gs.saveData.locale,
        mood,
        volume: gs.saveData.voiceVolume,
        enabled: gs.saveData.ttsEnabled,
        force: true,
      });
    };

    if (deletedCount >= 3) {
      speakLine(p.coreAllDeleted, 'sad');
      return;
    }

    if (coreKey === 'corazon') {
      speakLine(p.coreCorazon, 'angry');
      this.spawnPopupAttack();
    } else if (coreKey === 'memoria') {
      speakLine(p.coreMemoria, 'glitch');
      this.spawnCloneAttack();
      this.spawnPopupAttack();
    } else if (coreKey === 'voz') {
      speakLine(p.coreVoz, 'glitch');
    }
  }

  public onCloneTrashed(): void {
    if (gameState.isFrozen()) return;
    const lines = gameState.t().pipo.cloneTrashedLines;
    this.say(lines[Math.floor(Math.random() * lines.length)], 'angry', 4200);
  }

  public onFrozen(): void {
    if (this.state.hijackingWindowId) {
      windowManager.setWindowHijacked(this.state.hijackingWindowId, false);
    }
    this.rogueTargetWinId = null;
    this.state = {
      ...this.state,
      hijackingWindowId: null,
      rogueCursor: { ...this.state.rogueCursor, active: false },
    };
    this.say(gameState.t().pipo.frozenLine, 'frozen', 6400);
  }

  public onUnfrozen(): void {
    const gs = gameState.getState();
    const mood: PipoMood = gs.phase === 'phase4_boss' ? 'glitch' : 'angry';
    this.say(gameState.t().pipo.unfrozenLine, mood, 4800);
    gameState.triggerScreenShake('light');
  }

  public onTaskManagerOpened(): void {
    const gs = gameState.getState();
    if (!gs.pipoInstalled || gs.ending || gameState.isFrozen()) return;
    gameState.escalateToSuspicious();
    this.say(gameState.t().pipo.taskMgrOpened, 'confused', 5000);
  }

  public onCmdOpened(): void {
    const gs = gameState.getState();
    const p = gameState.t().pipo;
    if (!gs.pipoInstalled || gs.ending || gameState.isFrozen()) return;
    if (gs.phase === 'phase1_friendly') {
      this.say(p.cmdOpenedFriendly, 'happy', 4600);
    } else {
      this.say(p.cmdOpenedHostile, 'angry', 5200);
    }
  }

  public onAutoEscalated(): void {
    this.say(gameState.t().pipo.autoEscalated, 'confused', 6500);
    this.nextAttackAt = Date.now() + 6000;
  }

  private jumpAway(distance: number): void {
    const vw = typeof window !== 'undefined' ? window.innerWidth : 1024;
    const vh = typeof window !== 'undefined' ? window.innerHeight : 768;
    const angle = Math.random() * Math.PI * 2;
    this.targetX = Math.max(90, Math.min(vw - 120, this.state.x + Math.cos(angle) * distance));
    this.targetY = Math.max(70, Math.min(vh - 150, this.state.y + Math.sin(angle) * distance));
  }

  private spawnPopupAttack(): void {
    const popups = gameState.t().pipo.popups;
    const template = popups[Math.floor(Math.random() * popups.length)];
    windowManager.spawnPopup(template);
    audioSynth.playPopup();
  }

  private spawnCloneAttack(): void {
    const explorerWin = windowManager
      .getWindows()
      .find((w) => w.appId === 'explorer' && !w.minimized && w.props?.folderPath);
    const folder = explorerWin?.props?.folderPath;
    const targetFolder =
      folder &&
      (folder === 'C:\\Mis Documentos\\Respaldo' ||
        (folder === 'C:\\Sistema' && fileSystem.isSystemUnlocked())) &&
      Math.random() < 0.45
        ? folder
        : 'C:\\Escritorio';

    const clone = fileSystem.spawnClone(targetFolder);
    if (clone) {
      audioSynth.playPopup();
      this.say(gameState.t().pipo.cloneSpawned(clone.name), 'angry', 4500);
    }
  }

  private startWindowHijack(): void {
    const win = windowManager.getTopNonPopupWindow();
    if (!win) {
      this.spawnPopupAttack();
      return;
    }

    const vw = typeof window !== 'undefined' ? window.innerWidth : 1024;
    const vh = typeof window !== 'undefined' ? window.innerHeight : 768;

    const pushLeft = win.x > vw / 2;
    this.hijackTargetX = pushLeft ? 20 : Math.max(40, vw - win.width - 20);
    this.hijackTargetY = Math.max(
      16,
      Math.min(vh - win.height - 64, win.y + (Math.random() > 0.5 ? 110 : -90))
    );

    this.hijackEndAt = Date.now() + 2100;
    windowManager.setWindowHijacked(win.id, true);
    audioSynth.playHijack();

    this.state = {
      ...this.state,
      hijackingWindowId: win.id,
    };

    const mood: PipoMood = gameState.getState().phase === 'phase4_boss' ? 'glitch' : 'angry';
    this.say(gameState.t().pipo.hijackWindow, mood, 3600);
  }

  private startRogueCursorAttack(): boolean {
    const targetWin = windowManager
      .getWindows()
      .find(
        (w) =>
          !w.minimized &&
          !w.isPopup &&
          (w.appId === 'taskmgr' || w.appId === 'cmd' || w.appId === 'explorer')
      );
    if (!targetWin) return false;

    this.rogueTargetWinId = targetWin.id;
    this.rogueTargetX = targetWin.x + targetWin.width - 34;
    this.rogueTargetY = targetWin.y + 12;

    audioSynth.playHijack();
    this.state = {
      ...this.state,
      rogueCursor: {
        active: true,
        x: this.state.x,
        y: this.state.y,
        label: 'PIPO_MOUSE',
      },
    };
    this.say(
      gameState.t().pipo.rogueCursor(targetWin.title),
      gameState.getState().phase === 'phase4_boss' ? 'glitch' : 'angry',
      3800
    );
    return true;
  }

  private sabotageOpenNotepad(): void {
    const notepadWin = windowManager
      .getWindows()
      .find((w) => w.appId === 'notepad' && !w.minimized && w.props?.fileId);
    if (!notepadWin?.props?.fileId) return;
    if (notepadWin.props.fileId === 'file_abrazo') return;

    const lines = gameState.t().pipo.notepadSabotageLines;
    const line = lines[this.sabotageCount % lines.length];
    this.sabotageCount += 1;
    if (fileSystem.sabotageNotepadFile(notepadWin.props.fileId, line)) {
      audioSynth.playKeyType();
      this.say(gameState.t().pipo.notepadSabotage, 'angry', 3800);
    }
  }

  public tick(now: number): void {
    const gs = gameState.getState();

    if (gs.ending === 'secret' || gs.ending === 'repair' || gs.ending === 'floppy') {
      this.state = {
        ...this.state,
        visible: true,
        mood: 'love',
        hijackingWindowId: null,
        bobOffset: Math.sin(now / 360) * 5,
      };
      this.emit();
      return;
    }

    if (!gs.pipoInstalled || gs.ending) {
      return;
    }

    if (gs.paused) return;

    const frozen = gameState.isFrozen(now);
    const nightmareMult = gs.saveData.nightmareMode ? 0.78 : 1.0;

    let displayedText = this.state.displayedText;
    let isTalking = this.state.isTalking;
    let showBubble = this.state.showBubble;

    if (showBubble && this.typewriterIndex < this.state.dialogue.length) {
      const charDelay = frozen ? 95 : gs.phase === 'phase4_boss' ? 22 : 30;
      if (now - this.lastTypewriterTime >= charDelay) {
        this.typewriterIndex += 1;
        this.lastTypewriterTime = now;
        displayedText = this.state.dialogue.slice(0, this.typewriterIndex);
        if (this.typewriterIndex % 3 === 1) {
          audioSynth.playVoiceBlip(frozen ? 'frozen' : this.state.mood);
        }
      }
    } else if (showBubble) {
      isTalking = false;
      if (now > this.dialogueUntil) {
        showBubble = false;
      }
    }

    let mood = this.state.mood;
    if (frozen) {
      mood = 'frozen';
    } else if (!showBubble) {
      if (gs.phase === 'phase1_friendly') mood = 'happy';
      else if (gs.phase === 'phase2_suspicious') mood = 'confused';
      else if (gs.phase === 'phase3_panic') mood = 'angry';
      else if (gs.phase === 'phase4_boss') mood = 'glitch';
    }

    let x = this.state.x;
    let y = this.state.y;
    let vx = 0;
    let vy = 0;
    let facing = this.state.facing;
    let hijackingWindowId = this.state.hijackingWindowId;
    let rogueCursor = this.state.rogueCursor;

    if (!frozen) {
      if (rogueCursor.active && this.rogueTargetWinId) {
        const win = windowManager.getWindows().find((w) => w.id === this.rogueTargetWinId);
        if (!win || win.minimized) {
          rogueCursor = { ...rogueCursor, active: false };
          this.rogueTargetWinId = null;
        } else {
          this.rogueTargetX = win.x + win.width - 34;
          this.rogueTargetY = win.y + 12;
          const rdx = this.rogueTargetX - rogueCursor.x;
          const rdy = this.rogueTargetY - rogueCursor.y;
          const dist = Math.hypot(rdx, rdy);
          if (dist < 14) {
            windowManager.minimizeWindow(win.id);
            audioSynth.playClick();
            audioSynth.playPopup();
            gameState.showSystemAlert(gameState.t().alerts.rogueMinimized(win.title));
            rogueCursor = { ...rogueCursor, active: false };
            this.rogueTargetWinId = null;
          } else {
            const step = gs.phase === 'phase4_boss' ? 8.5 : 6.5;
            rogueCursor = {
              ...rogueCursor,
              x: rogueCursor.x + (rdx / dist) * step,
              y: rogueCursor.y + (rdy / dist) * step,
            };
          }
        }
      }

      if (hijackingWindowId) {
        const win = windowManager.getWindows().find((w) => w.id === hijackingWindowId);
        if (!win || win.minimized || now > this.hijackEndAt) {
          if (win) windowManager.setWindowHijacked(win.id, false);
          hijackingWindowId = null;
        } else {
          const nextWinX = win.x + (this.hijackTargetX - win.x) * 0.12;
          const nextWinY = win.y + (this.hijackTargetY - win.y) * 0.12;
          windowManager.moveWindow(win.id, nextWinX, nextWinY, true);
          this.targetX = nextWinX + win.width * 0.5;
          this.targetY = Math.max(54, nextWinY + 12);
        }
      } else if (now > this.nextWanderAt) {
        const vw = typeof window !== 'undefined' ? window.innerWidth : 1024;
        const vh = typeof window !== 'undefined' ? window.innerHeight : 768;
        const quizWin = windowManager
          .getWindows()
          .find((w) => w.appId === 'quiz' && !w.minimized);
        const topWin = windowManager.getTopNonPopupWindow();
        if (quizWin) {
          // Keep Pipo politely beside the Friendship Quiz so he never blocks answers
          this.targetX = Math.max(90, vw - 115);
          this.targetY = Math.max(130, vh - 155);
        } else if (
          (gs.phase === 'phase3_panic' || gs.phase === 'phase4_boss') &&
          topWin &&
          Math.random() < 0.35
        ) {
          this.targetX = Math.max(90, Math.min(vw - 110, topWin.x + topWin.width - 75));
          this.targetY = Math.max(70, Math.min(vh - 140, topWin.y + 44));
        } else {
          this.targetX = 110 + Math.random() * Math.max(120, vw - 240);
          this.targetY = 90 + Math.random() * Math.max(120, vh - 240);
        }
        this.nextWanderAt =
          now + (gs.phase === 'phase4_boss' ? 2400 : gs.phase === 'phase3_panic' ? 3500 : 5200);
      }

      const speed = gs.phase === 'phase4_boss' ? 0.13 : gs.phase === 'phase3_panic' ? 0.095 : 0.06;
      const dx = this.targetX - x;
      const dy = this.targetY - y;
      vx = dx * speed;
      vy = dy * speed;
      x += vx;
      y += vy;
      if (Math.abs(dx) > 4) {
        facing = dx < 0 ? 'left' : 'right';
      }

      if (
        gs.phase !== 'phase1_friendly' &&
        !hijackingWindowId &&
        now >= this.nextAttackAt
      ) {
        const roll = Math.random();
        if (gs.phase === 'phase2_suspicious') {
          if (roll < 0.5) this.spawnPopupAttack();
          else if (roll < 0.8) this.spawnCloneAttack();
          else this.sabotageOpenNotepad();
          this.nextAttackAt = now + (9500 + Math.random() * 3500) * nightmareMult;
        } else if (gs.phase === 'phase3_panic') {
          if (roll < 0.28) this.spawnPopupAttack();
          else if (roll < 0.52) this.startWindowHijack();
          else if (roll < 0.72 && now >= this.nextRogueAt && this.startRogueCursorAttack()) {
            this.nextRogueAt = now + 18000 * nightmareMult;
          } else if (roll < 0.9) this.spawnCloneAttack();
          else this.sabotageOpenNotepad();
          this.nextAttackAt = now + (6800 + Math.random() * 2500) * nightmareMult;
        } else if (gs.phase === 'phase4_boss') {
          if (!gs.fakeShutdownUsed && gs.controlPercent >= 62 && Math.random() < 0.32) {
            if (gameState.triggerFakeShutdown()) {
              audioSynth.playCrtPowerOff();
              this.say(gameState.t().pipo.fakeShutdownSay, 'glitch', 4800);
            }
          } else if (roll < 0.16 && windowManager.dropWindowsWithGravity() > 0) {
            audioSynth.playWindowThud();
            gameState.triggerScreenShake('heavy');
            this.say(gameState.t3().pipoExtras.gravityDropSay, 'glitch', 4200);
          } else if (roll < 0.3 && !gs.saveData.reduceGlitch) {
            const vw = typeof window !== 'undefined' ? window.innerWidth : 1024;
            const vh = typeof window !== 'undefined' ? window.innerHeight : 768;
            this.targetX = vw * 0.5;
            this.targetY = vh * 0.45;
            gameState.triggerGlassKnock();
            this.say(gameState.t3().pipoExtras.glassKnockSay, 'glitch', 3800);
          } else if (roll < 0.45) this.spawnPopupAttack();
          else if (roll < 0.54) this.startWindowHijack();
          else if (roll < 0.72 && now >= this.nextRogueAt && this.startRogueCursorAttack()) {
            this.nextRogueAt = now + 15000 * nightmareMult;
          } else if (roll < 0.86) this.spawnCloneAttack();
          else if (now >= this.nextInvertAt) {
            gameState.triggerInvertedCursor(4200);
            this.say(gameState.t().pipo.invertCursorSay, 'glitch', 4200);
            this.nextInvertAt = now + 22000;
          } else {
            this.sabotageOpenNotepad();
          }
          this.nextAttackAt = now + (5200 + Math.random() * 2000) * nightmareMult;
        }
      }
    }

    const dancing = gameState.isPipoDancing(now);
    const bobOffset = dancing
      ? Math.sin(now / 65) * 10
      : frozen
      ? 0
      : gs.phase === 'phase4_boss'
      ? Math.sin(now / 65) * 4
      : Math.sin(now / 260) * 5;

    this.state = {
      ...this.state,
      x,
      y,
      vx,
      vy,
      mood,
      facing,
      displayedText,
      showBubble,
      isTalking,
      hijackingWindowId,
      bobOffset,
      rogueCursor,
    };
    this.emit();
  }
}

export const pipoAI = new PipoAIController();
