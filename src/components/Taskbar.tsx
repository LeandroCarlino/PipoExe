import React, { useEffect, useRef, useState } from 'react';
import { audioSynth } from '../game/AudioSynth';
import { gameState } from '../game/GameState';
import { pipoAI } from '../game/PipoAI';
import { fileSystem } from '../os/FileSystem';
import { Locale } from '../os/types';
import { windowManager } from '../os/WindowManager';
import { RetroIcon } from './RetroIcons';

const QUICK_LOCALES: { id: Locale; label: string }[] = [
  { id: 'es', label: 'ES' },
  { id: 'en', label: 'EN' },
  { id: 'pt-BR', label: 'PT-BR' },
];

export const Taskbar: React.FC = () => {
  const [clock, setClock] = useState('19:98');
  const [trayTrashHover, setTrayTrashHover] = useState(false);
  const [, setTick] = useState(0);
  const clockClicksRef = useRef<{ count: number; lastAt: number }>({ count: 0, lastAt: 0 });

  useEffect(() => {
    const u1 = windowManager.subscribe(() => setTick((t) => t + 1));
    const u2 = gameState.subscribe(() => setTick((t) => t + 1));

    const updateClock = () => {
      const gs = gameState.getState();
      if (gs.controlPercent >= 78 && !gs.saveData.reduceGlitch && Math.random() < 0.45) {
        setClock(Math.random() > 0.5 ? '66:66' : 'PIPO');
        return;
      }
      const d = new Date();
      setClock(
        `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
      );
    };

    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => {
      u1();
      u2();
      window.clearInterval(timer);
    };
  }, []);

  const gs = gameState.getState();
  const t = gameState.t();
  const t3 = gameState.t3();
  const windows = windowManager.getWindows().filter((w) => !w.isPopup);
  const topWin = windowManager.getTopNonPopupWindow();
  const frozenMs = gameState.getFreezeRemainingMs();
  const controlRounded = Math.round(gs.controlPercent);

  const openQuickApp = (
    app:
      | 'explorer'
      | 'notepad'
      | 'taskmgr'
      | 'cmd'
      | 'mail'
      | 'chat'
      | 'mines'
      | 'defrag'
      | 'customize'
      | 'browser'
      | 'tapes'
      | 'paint'
  ) => {
    audioSynth.playClick();
    gameState.setStartMenuOpen(false);
    if (app === 'explorer') {
      windowManager.openWindow({
        appId: 'explorer',
        title: t.windows.explorer('C:\\'),
        icon: 'folder',
        width: 560,
        height: 375,
        props: { folderPath: 'C:\\' },
      });
    } else if (app === 'notepad') {
      windowManager.openWindow({
        appId: 'notepad',
        title: t.windows.notepad,
        icon: 'notepad',
        width: 450,
        height: 340,
      });
    } else if (app === 'taskmgr') {
      windowManager.openWindow({
        appId: 'taskmgr',
        title: t.windows.taskmgr,
        icon: 'taskmgr',
        width: 470,
        height: 350,
        singleton: true,
      });
      pipoAI.onTaskManagerOpened();
    } else if (app === 'cmd') {
      windowManager.openWindow({
        appId: 'cmd',
        title: t.windows.cmd,
        icon: 'cmd',
        width: 525,
        height: 335,
        singleton: true,
      });
      pipoAI.onCmdOpened();
    } else if (app === 'mail') {
      windowManager.openWindow({
        appId: 'mail',
        title: t.windows.mail,
        icon: 'mail',
        width: 575,
        height: 380,
        singleton: true,
      });
      pipoAI.onMailOpened();
    } else if (app === 'chat') {
      windowManager.openWindow({
        appId: 'chat',
        title: t.windows.chat,
        icon: 'chat',
        width: 490,
        height: 340,
        singleton: true,
      });
    } else if (app === 'mines') {
      windowManager.openWindow({
        appId: 'mines',
        title: t.windows.mines,
        icon: 'mines',
        width: 300,
        height: 345,
        singleton: true,
      });
    } else if (app === 'defrag') {
      windowManager.openWindow({
        appId: 'defrag',
        title: t.windows.defrag,
        icon: 'defrag',
        width: 455,
        height: 335,
        singleton: true,
      });
    } else if (app === 'customize') {
      windowManager.openWindow({
        appId: 'customize',
        title: t.windows.customize,
        icon: 'customize',
        width: 470,
        height: 370,
        singleton: true,
      });
    } else if (app === 'browser') {
      windowManager.openWindow({
        appId: 'browser',
        title: t3.windows.browser,
        icon: 'browser',
        width: 580,
        height: 400,
        singleton: true,
      });
      pipoAI.onBrowserOpened();
    } else if (app === 'tapes') {
      windowManager.openWindow({
        appId: 'tapes',
        title: t3.windows.tapes,
        icon: 'tapes',
        width: 440,
        height: 340,
        singleton: true,
      });
    } else if (app === 'paint') {
      windowManager.openWindow({
        appId: 'paint',
        title: t3.windows.paint,
        icon: 'paint',
        width: 445,
        height: 350,
        singleton: true,
      });
    }
  };

  const handleRestart = () => {
    audioSynth.playClick();
    gameState.resetGame();
    pipoAI.reset();
  };

  const handleClockClick = () => {
    audioSynth.playClick();
    const now = Date.now();
    if (now - clockClicksRef.current.lastAt > 2500) {
      clockClicksRef.current.count = 0;
    }
    clockClicksRef.current.count += 1;
    clockClicksRef.current.lastAt = now;
    if (clockClicksRef.current.count >= 5) {
      clockClicksRef.current.count = 0;
      audioSynth.playError();
      gameState.setY2kOpen(true);
    }
  };

  const handleTaskbarTrashDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setTrayTrashHover(false);
    const draggedId = e.dataTransfer.getData('text/plain') || gs.draggingNodeId;
    gameState.setDraggingNode(null);
    if (!draggedId) return;
    const res = fileSystem.deleteNode(draggedId, {
      viaCmd: false,
      isFrozen: gameState.isFrozen(),
    });
    if (!res.ok) {
      audioSynth.playError();
      gameState.showSystemAlert(res.reason ?? t.desktop.cannotTrash);
      return;
    }
    if (res.coreKey) {
      const count = gameState.onCoreFileDeleted(res.coreKey);
      pipoAI.onCoreDeleted(res.coreKey, count);
    } else if (res.wasClone) {
      gameState.onCloneTrashed();
      pipoAI.onCloneTrashed();
    } else {
      audioSynth.playTrashCrush();
    }
  };

  return (
    <>
      {gs.startMenuOpen && (
        <div className="start-menu-backdrop" onClick={() => gameState.setStartMenuOpen(false)}>
          <div className="win98-start-menu" onClick={(e) => e.stopPropagation()}>
            <div className="start-menu-spine">
              <span>WIN98 • PIPO.EXE</span>
            </div>
            <div className="start-menu-content">
              <div className="start-section-label">{t.taskbar.startMenu.programs}</div>
              <button className="start-item" onClick={() => openQuickApp('explorer')}>
                <RetroIcon kind="folder" size={16} /> {t.taskbar.startMenu.explorer}
              </button>
              <button className="start-item" onClick={() => openQuickApp('mail')}>
                <RetroIcon kind="mail" size={16} /> {t.taskbar.startMenu.mail}
              </button>
              <button className="start-item" onClick={() => openQuickApp('chat')}>
                <RetroIcon kind="chat" size={16} /> {t.taskbar.startMenu.chat}
              </button>
              <button className="start-item" onClick={() => openQuickApp('browser')}>
                <RetroIcon kind="browser" size={16} /> {t3.shortcuts.browser}
              </button>
              <button className="start-item" onClick={() => openQuickApp('tapes')}>
                <RetroIcon kind="tapes" size={16} /> {t3.shortcuts.tapes}
              </button>
              <button className="start-item" onClick={() => openQuickApp('paint')}>
                <RetroIcon kind="paint" size={16} /> {t3.shortcuts.paint}
              </button>
              <button className="start-item" onClick={() => openQuickApp('mines')}>
                <RetroIcon kind="mines" size={16} /> {t.taskbar.startMenu.mines}
              </button>
              <button className="start-item" onClick={() => openQuickApp('defrag')}>
                <RetroIcon kind="defrag" size={16} /> {t.taskbar.startMenu.defrag}
              </button>
              <button className="start-item" onClick={() => openQuickApp('taskmgr')}>
                <RetroIcon kind="taskmgr" size={16} /> {t.taskbar.startMenu.taskmgr}
              </button>
              <button className="start-item" onClick={() => openQuickApp('cmd')}>
                <RetroIcon kind="cmd" size={16} /> {t.taskbar.startMenu.cmd}
              </button>
              <button className="start-item" onClick={() => openQuickApp('customize')}>
                <RetroIcon kind="customize" size={16} /> {t.taskbar.startMenu.customize}
              </button>

              <div className="start-divider" />

              <button
                className="start-item start-item-highlight"
                onClick={() => {
                  audioSynth.playClick();
                  gameState.setPauseModalOpen(true);
                }}
              >
                <span>⚙</span> {t.taskbar.startMenu.pauseAndOptions} (
                {gs.saveData.unlockedEndings.length}/6)
              </button>

              <div className="start-divider" />

              <div className="start-locale-row">
                <span className="start-section-label">{t.taskbar.startMenu.language}:</span>
                <div className="start-locale-pills">
                  {QUICK_LOCALES.map((loc) => (
                    <button
                      key={loc.id}
                      className={`win98-btn mini-locale-btn ${
                        gs.saveData.locale === loc.id ? 'locale-active' : ''
                      }`}
                      onClick={() => {
                        audioSynth.playClick();
                        gameState.updateSettings({ locale: loc.id });
                      }}
                    >
                      {loc.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="start-divider" />

              <div className="start-footer-actions">
                <button
                  className="win98-btn"
                  onClick={() => {
                    audioSynth.playClick();
                    gameState.setStartMenuOpen(false);
                  }}
                >
                  {t.taskbar.startMenu.resume}
                </button>
                <button className="win98-btn danger-btn" onClick={handleRestart}>
                  {t.taskbar.startMenu.restart}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <footer className="win98-taskbar">
        <button
          className={`win98-start-btn ${gs.startMenuOpen ? 'pressed' : ''}`}
          onClick={() => {
            audioSynth.playClick();
            gameState.setStartMenuOpen(!gs.startMenuOpen);
          }}
        >
          <span className="win-flag" aria-hidden="true">
            ⊞
          </span>
          <strong>{t.taskbar.start}</strong>
        </button>

        <div className="taskbar-divider" />

        <div className="taskbar-quicklaunch">
          <button
            className="quick-btn"
            title={t.taskbar.quickTaskmgr}
            onClick={() => openQuickApp('taskmgr')}
          >
            <RetroIcon kind="taskmgr" size={16} />
          </button>
          <button
            className="quick-btn"
            title={t.taskbar.quickCmd}
            onClick={() => openQuickApp('cmd')}
          >
            <RetroIcon kind="cmd" size={16} />
          </button>
          <button
            className={`quick-btn ${
              gs.draggingNodeId ? 'quick-trash-ready' : ''
            } ${trayTrashHover ? 'quick-trash-hover' : ''}`}
            title={t.taskbar.quickTrash}
            onClick={() => {
              audioSynth.playClick();
              windowManager.openWindow({
                appId: 'recycle',
                title: t.windows.recycle,
                icon:
                  fileSystem.getRecycleBinItems().length > 0 ? 'recycle_full' : 'recycle_empty',
                width: 440,
                height: 290,
                singleton: true,
              });
            }}
            onDragOver={(e) => {
              e.preventDefault();
              setTrayTrashHover(true);
            }}
            onDragLeave={() => setTrayTrashHover(false)}
            onDrop={handleTaskbarTrashDrop}
          >
            <RetroIcon
              kind={fileSystem.getRecycleBinItems().length > 0 ? 'recycle_full' : 'recycle_empty'}
              size={16}
            />
          </button>
        </div>

        <div className="taskbar-divider" />

        <div className="taskbar-windows">
          {windows.map((w) => (
            <button
              key={w.id}
              className={`taskbar-win-btn ${
                !w.minimized && topWin?.id === w.id ? 'active' : ''
              }`}
              onClick={() => {
                audioSynth.playClick();
                windowManager.toggleMinimize(w.id);
              }}
            >
              <RetroIcon kind={w.icon} size={15} />
              <span>{w.title}</span>
            </button>
          ))}
        </div>

        <div className="taskbar-tray">
          {gs.pipoInstalled && !gs.ending && (
            <div
              className={`control-meter ${
                controlRounded >= 75 ? 'meter-critical' : controlRounded >= 45 ? 'meter-warn' : ''
              }`}
              title={t.taskbar.controlTooltip}
            >
              <span className="meter-label">
                {frozenMs > 0
                  ? `❄ ${(frozenMs / 1000).toFixed(1)}s`
                  : t.taskbar.controlLabel(controlRounded)}
              </span>
              <div className="meter-track">
                <div
                  className="meter-fill"
                  style={{
                    width: `${controlRounded}%`,
                    backgroundColor:
                      frozenMs > 0
                        ? '#55d8ff'
                        : controlRounded >= 75
                        ? '#ff2233'
                        : controlRounded >= 45
                        ? '#ff9800'
                        : '#2ecc71',
                  }}
                />
              </div>
            </div>
          )}

          {gs.pipoInstalled && !gs.ending && (
            <div className="cores-pill" title={t.taskbar.coresTooltip}>
              {t.taskbar.coresLabel(gameState.getDeletedCoresCount())}
            </div>
          )}

          <button
            className={`tray-pause-btn ${gs.pauseModalOpen ? 'active' : ''}`}
            title={t.taskbar.pauseTooltip}
            onClick={() => {
              audioSynth.playClick();
              gameState.setPauseModalOpen(!gs.pauseModalOpen);
            }}
          >
            ⏸
          </button>

          <button
            className="tray-clock-btn"
            title={t.taskbar.clockTooltip}
            onClick={handleClockClick}
          >
            {clock}
          </button>
        </div>
      </footer>
    </>
  );
};
