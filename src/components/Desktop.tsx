import React, { useEffect, useState } from 'react';
import { audioSynth } from '../game/AudioSynth';
import { gameState } from '../game/GameState';
import { pipoAI } from '../game/PipoAI';
import { BrowserApp } from '../os/Apps/BrowserApp';
import { ChatApp } from '../os/Apps/ChatApp';
import { CmdApp } from '../os/Apps/CmdApp';
import { CustomizeApp } from '../os/Apps/CustomizeApp';
import { DefragApp } from '../os/Apps/DefragApp';
import { ExplorerApp } from '../os/Apps/ExplorerApp';
import { FriendshipQuizApp } from '../os/Apps/FriendshipQuizApp';
import { ImageViewerApp } from '../os/Apps/ImageViewerApp';
import { InstallerApp } from '../os/Apps/InstallerApp';
import { MailApp } from '../os/Apps/MailApp';
import { MinesApp } from '../os/Apps/MinesApp';
import { NotepadApp } from '../os/Apps/NotepadApp';
import { PaintApp } from '../os/Apps/PaintApp';
import { PipoPopupApp } from '../os/Apps/PipoPopupApp';
import { RecycleBinApp } from '../os/Apps/RecycleBinApp';
import { TapePlayerApp } from '../os/Apps/TapePlayerApp';
import { TaskManagerApp } from '../os/Apps/TaskManagerApp';
import { fileSystem } from '../os/FileSystem';
import { ContextMenuState, IconKind, WindowState } from '../os/types';
import { windowManager } from '../os/WindowManager';
import { PauseMenu } from './PauseMenu';
import { PipoSprite } from './PipoSprite';
import { RetroIcon } from './RetroIcons';
import { StickyNote } from './StickyNote';
import { Taskbar } from './Taskbar';
import { WindowFrame } from './WindowFrame';

interface DesktopShortcut {
  id: string;
  label: string;
  corruptedLabel?: string;
  icon: IconKind;
  isRecycle?: boolean;
  highlight?: boolean;
  onOpen: () => void;
}

export const Desktop: React.FC = () => {
  const [selectedIcon, setSelectedIcon] = useState<string | null>(null);
  const [recycleHover, setRecycleHover] = useState(false);
  const [contextMenu, setContextMenu] = useState<ContextMenuState | null>(null);
  const [shaking, setShaking] = useState<'none' | 'light' | 'heavy'>('none');
  const [glassKnockActive, setGlassKnockActive] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [, setTick] = useState(0);

  useEffect(() => {
    const u1 = windowManager.subscribe(() => setTick((t) => t + 1));
    const u2 = fileSystem.subscribe(() => setTick((t) => t + 1));
    const u3 = gameState.subscribe(() => setTick((t) => t + 1));
    return () => {
      u1();
      u2();
      u3();
    };
  }, []);

  const gs = gameState.getState();
  const t = gameState.t();
  const t3 = gameState.t3();

  useEffect(() => {
    if (gs.shakeTick === 0 || gs.saveData.reduceGlitch) return;
    setShaking(gs.shakeIntensity);
    const timer = window.setTimeout(
      () => setShaking('none'),
      gs.shakeIntensity === 'heavy' ? 420 : 240
    );
    return () => window.clearTimeout(timer);
  }, [gs.shakeTick, gs.shakeIntensity, gs.saveData.reduceGlitch]);

  useEffect(() => {
    if (gs.glassKnockTick === 0 || gs.saveData.reduceGlitch) return;
    setGlassKnockActive(true);
    const timer = window.setTimeout(() => setGlassKnockActive(false), 680);
    return () => window.clearTimeout(timer);
  }, [gs.glassKnockTick, gs.saveData.reduceGlitch]);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (gameState.isCursorInverted()) {
        setCursorPos({
          x: window.innerWidth - e.clientX,
          y: window.innerHeight - e.clientY,
        });
      }
    };
    window.addEventListener('mousemove', onMouseMove);
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  const windows = windowManager.getWindows();
  const ghosts = windowManager.getGhosts();
  const topWin = windowManager.getTopNonPopupWindow();
  const desktopClones = fileSystem.getDesktopClones();
  const recycleCount = fileSystem.getRecycleBinItems().length;
  const isFrozen = gameState.isFrozen();
  const isCorrupted = gs.controlPercent >= 45 && !gs.saveData.reduceGlitch;
  const isInverted = gameState.isCursorInverted();
  const isFlipped = gameState.isScreenFlipped();

  const openExplorer = (path: string) => {
    windowManager.openWindow({
      appId: 'explorer',
      title: t.windows.explorer(path),
      icon: path === 'C:\\' ? 'pc' : path.includes('Fotos') ? 'image' : 'folder',
      width: 560,
      height: 375,
      props: { folderPath: path },
    });
    pipoAI.onFolderOpened(path);
  };

  const openNotepad = (fileId: string, title: string, icon: IconKind = 'notepad') => {
    windowManager.openWindow({
      appId: 'notepad',
      title: t.windows.notepadFile(title),
      icon,
      width: 470,
      height: 360,
      props: { fileId },
    });
    pipoAI.onFileOpened(fileId);
  };

  const openInstaller = () => {
    windowManager.openWindow({
      appId: 'installer',
      title: t.windows.installer,
      icon: 'pipo',
      width: 410,
      height: 255,
      singleton: true,
    });
  };

  const openTaskMgr = () => {
    windowManager.openWindow({
      appId: 'taskmgr',
      title: t.windows.taskmgr,
      icon: 'taskmgr',
      width: 475,
      height: 355,
      singleton: true,
    });
    pipoAI.onTaskManagerOpened();
  };

  const openCmd = () => {
    windowManager.openWindow({
      appId: 'cmd',
      title: t.windows.cmd,
      icon: 'cmd',
      width: 525,
      height: 335,
      singleton: true,
    });
    pipoAI.onCmdOpened();
  };

  const openMail = () => {
    windowManager.openWindow({
      appId: 'mail',
      title: t.windows.mail,
      icon: 'mail',
      width: 575,
      height: 380,
      singleton: true,
    });
    pipoAI.onMailOpened();
  };

  const openChat = () => {
    windowManager.openWindow({
      appId: 'chat',
      title: t.windows.chat,
      icon: 'chat',
      width: 490,
      height: 340,
      singleton: true,
    });
  };

  const openMines = () => {
    windowManager.openWindow({
      appId: 'mines',
      title: t.windows.mines,
      icon: 'mines',
      width: 300,
      height: 345,
      singleton: true,
    });
  };

  const openDefrag = () => {
    windowManager.openWindow({
      appId: 'defrag',
      title: t.windows.defrag,
      icon: 'defrag',
      width: 455,
      height: 335,
      singleton: true,
    });
  };

  const openCustomize = () => {
    windowManager.openWindow({
      appId: 'customize',
      title: t.windows.customize,
      icon: 'customize',
      width: 470,
      height: 370,
      singleton: true,
    });
  };

  const openBrowser = () => {
    windowManager.openWindow({
      appId: 'browser',
      title: t3.windows.browser,
      icon: 'browser',
      width: 580,
      height: 400,
      singleton: true,
    });
    pipoAI.onBrowserOpened();
  };

  const openQuiz = () => {
    windowManager.openWindow({
      appId: 'quiz',
      title: t3.windows.quiz,
      icon: 'quiz',
      width: 390,
      height: 315,
      singleton: true,
    });
  };

  const openTapes = () => {
    windowManager.openWindow({
      appId: 'tapes',
      title: t3.windows.tapes,
      icon: 'tapes',
      width: 440,
      height: 340,
      singleton: true,
    });
  };

  const openPaint = () => {
    windowManager.openWindow({
      appId: 'paint',
      title: t3.windows.paint,
      icon: 'paint',
      width: 445,
      height: 350,
      singleton: true,
    });
  };

  const openRecycle = () => {
    windowManager.openWindow({
      appId: 'recycle',
      title: t.windows.recycle,
      icon: recycleCount > 0 ? 'recycle_full' : 'recycle_empty',
      width: 440,
      height: 290,
      singleton: true,
    });
  };

  const scText = t.desktop.shortcuts;
  const shortcuts: DesktopShortcut[] = [
    {
      id: 'sc_pipo',
      label: scText.pipo,
      corruptedLabel: scText.pipoCorrupt,
      icon: 'pipo',
      highlight: !gs.pipoInstalled,
      onOpen: openInstaller,
    },
    {
      id: 'sc_pc',
      label: scText.pc,
      corruptedLabel: scText.pcCorrupt,
      icon: 'pc',
      onOpen: () => openExplorer('C:\\'),
    },
    {
      id: 'sc_docs',
      label: scText.docs,
      corruptedLabel: scText.docsCorrupt,
      icon: 'folder',
      onOpen: () => openExplorer('C:\\Mis Documentos'),
    },
    {
      id: 'sc_fotos',
      label: scText.fotos,
      corruptedLabel: scText.fotosCorrupt,
      icon: 'image',
      onOpen: () => openExplorer('C:\\Mis Documentos\\Fotos'),
    },
    {
      id: 'sc_recycle',
      label: scText.recycle,
      corruptedLabel: scText.recycleCorrupt,
      icon: recycleCount > 0 ? 'recycle_full' : 'recycle_empty',
      isRecycle: true,
      onOpen: openRecycle,
    },
    {
      id: 'sc_leeme',
      label: scText.leeme,
      corruptedLabel: scText.leemeCorrupt,
      icon: 'notepad',
      onOpen: () => openNotepad('file_leeme', scText.leeme),
    },
    {
      id: 'sc_mail',
      label: scText.mail,
      corruptedLabel: scText.mailCorrupt,
      icon: 'mail',
      onOpen: openMail,
    },
    {
      id: 'sc_chat',
      label: scText.chat,
      corruptedLabel: scText.chatCorrupt,
      icon: 'chat',
      onOpen: openChat,
    },
    {
      id: 'sc_browser',
      label: t3.shortcuts.browser,
      corruptedLabel: t3.shortcuts.browserCorrupt,
      icon: 'browser',
      onOpen: openBrowser,
    },
    {
      id: 'sc_quiz',
      label: t3.shortcuts.quiz,
      corruptedLabel: t3.shortcuts.quizCorrupt,
      icon: 'quiz',
      onOpen: openQuiz,
    },
    {
      id: 'sc_tapes',
      label: t3.shortcuts.tapes,
      corruptedLabel: t3.shortcuts.tapesCorrupt,
      icon: 'tapes',
      onOpen: openTapes,
    },
    {
      id: 'sc_paint',
      label: t3.shortcuts.paint,
      corruptedLabel: t3.shortcuts.paintCorrupt,
      icon: 'paint',
      onOpen: openPaint,
    },
    {
      id: 'sc_mines',
      label: scText.mines,
      corruptedLabel: scText.minesCorrupt,
      icon: 'mines',
      onOpen: openMines,
    },
    {
      id: 'sc_defrag',
      label: scText.defrag,
      corruptedLabel: scText.defragCorrupt,
      icon: 'defrag',
      onOpen: openDefrag,
    },
    {
      id: 'sc_taskmgr',
      label: scText.taskmgr,
      corruptedLabel: scText.taskmgrCorrupt,
      icon: 'taskmgr',
      onOpen: openTaskMgr,
    },
    {
      id: 'sc_cmd',
      label: scText.cmd,
      corruptedLabel: scText.cmdCorrupt,
      icon: 'cmd',
      onOpen: openCmd,
    },
    {
      id: 'sc_customize',
      label: scText.customize,
      corruptedLabel: scText.customizeCorrupt,
      icon: 'customize',
      onOpen: openCustomize,
    },
  ];

  const trashFileById = (nodeId: string) => {
    const res = fileSystem.deleteNode(nodeId, { viaCmd: false, isFrozen });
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

  const handleDesktopContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    setContextMenu({
      x: Math.min(e.clientX, window.innerWidth - 220),
      y: Math.min(e.clientY, window.innerHeight - 235),
      items: [
        { label: t.desktop.ctx.openPc, action: () => openExplorer('C:\\') },
        { label: t.desktop.ctx.openMail, action: openMail },
        { label: t.desktop.ctx.openChat, action: openChat },
        { label: t.desktop.ctx.taskmgr, action: openTaskMgr },
        { label: t.desktop.ctx.openCmd, action: openCmd },
        { label: '', divider: true },
        { label: t.desktop.ctx.customize, action: openCustomize },
        {
          label: t.desktop.ctx.refresh,
          action: () => {
            audioSynth.playClick();
            gameState.showSystemAlert(t.desktop.ctx.refreshedToast);
          },
        },
        {
          label: t.desktop.ctx.pauseOptions,
          action: () => gameState.setPauseModalOpen(true),
        },
      ],
    });
  };

  const handleCloneContextMenu = (e: React.MouseEvent, cloneId: string, name: string) => {
    e.preventDefault();
    e.stopPropagation();
    setContextMenu({
      x: Math.min(e.clientX, window.innerWidth - 215),
      y: Math.min(e.clientY, window.innerHeight - 130),
      items: [
        {
          label: t.desktop.ctx.openFile(name),
          action: () => openNotepad(cloneId, name, 'clone'),
        },
        {
          label: t.desktop.ctx.sendToTrash,
          danger: true,
          action: () => trashFileById(cloneId),
        },
      ],
    });
  };

  const renderWindowContent = (win: WindowState) => {
    switch (win.appId) {
      case 'explorer':
        return <ExplorerApp windowId={win.id} initialPath={win.props?.folderPath} />;
      case 'notepad':
        return <NotepadApp fileId={win.props?.fileId} />;
      case 'taskmgr':
        return <TaskManagerApp />;
      case 'cmd':
        return <CmdApp />;
      case 'recycle':
        return <RecycleBinApp />;
      case 'installer':
        return <InstallerApp windowId={win.id} />;
      case 'mail':
        return <MailApp />;
      case 'chat':
        return <ChatApp />;
      case 'mines':
        return <MinesApp />;
      case 'defrag':
        return <DefragApp />;
      case 'imgview':
        return <ImageViewerApp imageNodeId={win.props?.imageNodeId} />;
      case 'customize':
        return <CustomizeApp />;
      case 'browser':
        return <BrowserApp />;
      case 'quiz':
        return <FriendshipQuizApp windowId={win.id} />;
      case 'tapes':
        return <TapePlayerApp />;
      case 'paint':
        return <PaintApp />;
      case 'popup':
        return win.props?.popup ? (
          <PipoPopupApp windowId={win.id} popup={win.props.popup} />
        ) : null;
      default:
        return null;
    }
  };

  const corruptionLevel =
    gs.ending === 'secret' || gs.ending === 'repair'
      ? 'secret'
      : gs.saveData.reduceGlitch
      ? gs.controlPercent >= 60
        ? 'warn-safe'
        : 'clean'
      : gs.controlPercent >= 75
      ? 'critical'
      : gs.controlPercent >= 45
      ? 'high'
      : gs.controlPercent >= 20
      ? 'medium'
      : 'clean';

  const mins = Math.floor(gs.elapsedSeconds / 60);
  const secs = (gs.elapsedSeconds % 60).toFixed(1).padStart(4, '0');

  return (
    <div
      className={`os-viewport wp-${gs.saveData.wallpaper} theme-${gs.saveData.theme} corruption-${corruptionLevel} ${
        gs.saveData.reduceGlitch ? 'reduce-glitch' : ''
      } ${shaking !== 'none' ? `shake-${shaking}` : ''} ${
        isFrozen ? 'world-frozen' : ''
      } ${isFlipped ? 'screen-flipped' : ''}`}
      onContextMenu={handleDesktopContextMenu}
      onClick={() => {
        setSelectedIcon(null);
        setContextMenu(null);
      }}
    >
      <div className="crt-scanlines" aria-hidden="true" />
      {!gs.saveData.reduceGlitch && <div className="crt-vignette" aria-hidden="true" />}
      {!gs.saveData.reduceGlitch && <div className="crt-power-beam" aria-hidden="true" />}
      {glassKnockActive && (
        <div className="glass-knock-overlay" aria-hidden="true">
          <div className="glass-knock-ring" />
        </div>
      )}
      {!gs.saveData.reduceGlitch && gs.controlPercent >= 45 && !gs.ending && (
        <div className="vhs-glitch-overlay" aria-hidden="true" />
      )}

      {!gs.pipoInstalled && !gs.ending && (
        <div className="intro-hint-banner">
          <span>
            {t.desktop.introBannerPrefix}
            <code>PIPO_INSTALLER.exe</code>
            {t.desktop.introBannerMid}
            <code>{scText.leeme}</code>
            {t.desktop.introBannerEnd}
          </span>
        </div>
      )}

      {/* Optional Speedrun / Nightmare HUD Pills */}
      {(gs.saveData.speedrunMode || gs.saveData.nightmareMode) && !gs.ending && (
        <div className="hud-mode-pills">
          {gs.saveData.nightmareMode && (
            <span className="hud-pill hud-nightmare">{t.desktop.nightmareBadge}</span>
          )}
          {gs.saveData.speedrunMode && (
            <span className="hud-pill hud-speedrun">
              {t.desktop.speedrunLabel} {mins}:{secs}
            </span>
          )}
        </div>
      )}

      {isInverted && (
        <>
          <div className="inverted-banner">{t.desktop.invertedBanner}</div>
          <div
            className="ghost-inverted-cursor"
            style={{ left: `${cursorPos.x}px`, top: `${cursorPos.y}px` }}
            aria-hidden="true"
          >
            ↖
          </div>
        </>
      )}

      {isFlipped && <div className="inverted-banner">{t.desktop.flippedBanner}</div>}

      <div className="desktop-icons">
        {shortcuts.map((sc) => {
          const displayLabel =
            isCorrupted && sc.corruptedLabel && !isFrozen ? sc.corruptedLabel : sc.label;
          return (
            <button
              key={sc.id}
              className={`desktop-icon ${selectedIcon === sc.id ? 'selected' : ''} ${
                sc.highlight ? 'icon-pulse' : ''
              } ${sc.isRecycle && recycleHover ? 'recycle-drop-active' : ''}`}
              onClick={(e) => {
                e.stopPropagation();
                audioSynth.playClick();
                setSelectedIcon(sc.id);
              }}
              onDoubleClick={(e) => {
                e.stopPropagation();
                audioSynth.playClick();
                sc.onOpen();
              }}
              onDragOver={
                sc.isRecycle
                  ? (e) => {
                      e.preventDefault();
                      setRecycleHover(true);
                    }
                  : undefined
              }
              onDragLeave={sc.isRecycle ? () => setRecycleHover(false) : undefined}
              onDrop={
                sc.isRecycle
                  ? (e) => {
                      e.preventDefault();
                      setRecycleHover(false);
                      const draggedId =
                        e.dataTransfer.getData('text/plain') || gs.draggingNodeId;
                      if (draggedId) trashFileById(draggedId);
                      gameState.setDraggingNode(null);
                    }
                  : undefined
              }
            >
              <RetroIcon kind={sc.icon} size={32} />
              <span>{displayLabel}</span>
              {sc.highlight && <em className="new-pill">{t.desktop.newPill}</em>}
              {sc.isRecycle && gs.draggingNodeId && (
                <em className="drop-pill">{t.desktop.dropPill}</em>
              )}
            </button>
          );
        })}

        {desktopClones.map((clone) => (
          <button
            key={clone.id}
            className={`desktop-icon clone-icon ${selectedIcon === clone.id ? 'selected' : ''} ${
              isFrozen ? 'clone-frozen-reveal' : ''
            }`}
            draggable
            onDragStart={(e) => {
              e.dataTransfer.setData('text/plain', clone.id);
              gameState.setDraggingNode(clone.id);
            }}
            onDragEnd={() => gameState.setDraggingNode(null)}
            onClick={(e) => {
              e.stopPropagation();
              audioSynth.playClick();
              setSelectedIcon(clone.id);
            }}
            onDoubleClick={(e) => {
              e.stopPropagation();
              openNotepad(clone.id, clone.name, 'clone');
            }}
            onContextMenu={(e) => handleCloneContextMenu(e, clone.id, clone.name)}
            title={t.desktop.cloneTooltip}
          >
            <RetroIcon kind="clone" size={32} />
            <span>{clone.name}</span>
            <em className="fake-pill">
              {isFrozen ? t.desktop.cloneFakeLabel : t.desktop.fakePill}
            </em>
          </button>
        ))}
      </div>

      {!gs.saveData.reduceGlitch &&
        ghosts.map((g) => (
          <div
            key={g.id}
            className="win98-ghost"
            style={{
              left: `${g.x}px`,
              top: `${g.y}px`,
              width: `${g.width}px`,
              height: `${g.height}px`,
            }}
          >
            <div className="win98-ghost-bar">{g.title}</div>
          </div>
        ))}

      {windows.map((win) => (
        <WindowFrame key={win.id} win={win} isTop={topWin?.id === win.id || Boolean(win.isPopup)}>
          {renderWindowContent(win)}
        </WindowFrame>
      ))}

      <StickyNote />
      <PipoSprite />

      {/* Y2K Clock 5-Click Easter Egg Modal */}
      {gs.y2kOpen && (
        <div className="pause-backdrop" onClick={() => gameState.setY2kOpen(false)}>
          <div className="win98-window y2k-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="win98-titlebar title-popup">
              <div className="win98-title-left">
                <RetroIcon kind="warning" size={16} />
                <span className="win98-title-text">{t.desktop.y2k.title}</span>
              </div>
            </div>
            <div className="y2k-body">
              <h3>{t.desktop.y2k.heading}</h3>
              <p>{t.desktop.y2k.body}</p>
              <button
                className="win98-btn"
                onClick={() => {
                  audioSynth.playClick();
                  gameState.setY2kOpen(false);
                }}
              >
                {t.desktop.y2k.btn}
              </button>
            </div>
          </div>
        </div>
      )}

      {gs.fakeShutdownStage !== 'none' && (
        <div className="fake-shutdown-overlay">
          {gs.fakeShutdownStage === 'shutting_down' ? (
            <div className="fake-shutdown-text">
              <p>{t.desktop.fakeShutdown.shuttingDown}</p>
              <span className="fake-shutdown-orange">
                {t.desktop.fakeShutdown.safeToTurnOff}
              </span>
            </div>
          ) : (
            <div className="fake-shutdown-prank">
              <strong>{t.desktop.fakeShutdown.prankTitle}</strong>
              <span>{t.desktop.fakeShutdown.prankSub}</span>
            </div>
          )}
        </div>
      )}

      {gs.achievementToast && (
        <div className="achievement-toast">
          {t.alerts.achievementUnlocked(
            gs.achievementToast === 'quiz_friend'
              ? t3.pauseExtras.quiz_friend_name
              : gs.achievementToast === 'tape_decoder'
              ? t3.pauseExtras.tape_decoder_name
              : t.pause.achNames[gs.achievementToast]
          )}
        </div>
      )}

      {gs.systemAlert && <div className="system-toast">{gs.systemAlert}</div>}

      {contextMenu && (
        <div
          className="win98-context-menu"
          style={{ left: `${contextMenu.x}px`, top: `${contextMenu.y}px` }}
          onClick={(e) => e.stopPropagation()}
        >
          {contextMenu.items.map((item, idx) =>
            item.divider ? (
              <div key={idx} className="context-divider" />
            ) : (
              <button
                key={idx}
                className={`context-item ${item.danger ? 'danger' : ''}`}
                disabled={item.disabled}
                onClick={() => {
                  setContextMenu(null);
                  item.action?.();
                }}
              >
                {item.label}
              </button>
            )
          )}
        </div>
      )}

      <PauseMenu />
      <Taskbar />
    </div>
  );
};
