import React, { useEffect, useState } from 'react';
import { RetroIcon } from '../../components/RetroIcons';
import { audioSynth } from '../../game/AudioSynth';
import { gameState } from '../../game/GameState';
import { pipoAI } from '../../game/PipoAI';
import { fileSystem } from '../FileSystem';
import { FileNode } from '../types';
import { windowManager } from '../WindowManager';

interface ExplorerAppProps {
  windowId: string;
  initialPath?: string;
}

export const ExplorerApp: React.FC<ExplorerAppProps> = ({
  windowId,
  initialPath = 'C:\\',
}) => {
  const [currentPath, setCurrentPath] = useState(initialPath);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [passwordInput, setPasswordInput] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [deleteFeedback, setDeleteFeedback] = useState<string | null>(null);
  const [dodgeOffset, setDodgeOffset] = useState({ x: 0, y: 0 });
  const [, setTick] = useState(0);

  useEffect(() => {
    const u1 = fileSystem.subscribe(() => setTick((t) => t + 1));
    const u2 = gameState.subscribe(() => setTick((t) => t + 1));
    return () => {
      u1();
      u2();
    };
  }, []);

  useEffect(() => {
    setCurrentPath(initialPath);
  }, [initialPath]);

  const gs = gameState.getState();
  const t = gameState.t();
  const te = t.explorer;
  const isFrozen = gameState.isFrozen();
  const isCorrupted = gs.controlPercent >= 45 && !gs.saveData.reduceGlitch;
  const systemLocked = currentPath === 'C:\\Sistema' && !fileSystem.isSystemUnlocked();
  const items = systemLocked ? [] : fileSystem.getFolderContents(currentPath);
  const selectedNode = items.find((n) => n.id === selectedId) ?? null;

  const quickFolders = [
    { label: te.quickFolders.pc, path: 'C:\\', icon: 'pc' as const },
    { label: te.quickFolders.desktop, path: 'C:\\Escritorio', icon: 'folder' as const },
    { label: te.quickFolders.docs, path: 'C:\\Mis Documentos', icon: 'folder' as const },
    { label: te.quickFolders.photos, path: 'C:\\Mis Documentos\\Fotos', icon: 'image' as const },
    { label: te.quickFolders.backup, path: 'C:\\Mis Documentos\\Respaldo', icon: 'folder' as const },
    {
      label: te.quickFolders.system,
      path: 'C:\\Sistema',
      icon: fileSystem.isSystemUnlocked() ? ('folder' as const) : ('folder_locked' as const),
    },
    { label: te.quickFolders.floppy, path: 'A:\\', icon: 'floppy' as const },
  ];

  const navigate = (nextPath: string) => {
    audioSynth.playClick();
    audioSynth.playHddSeek();
    setCurrentPath(nextPath);
    setSelectedId(null);
    setDeleteFeedback(null);
    setPasswordError('');
    setDodgeOffset({ x: 0, y: 0 });
    windowManager.updateWindowProps(windowId, { folderPath: nextPath }, t.windows.explorer(nextPath));
    pipoAI.onFolderOpened(nextPath);
  };

  const goUp = () => {
    if (currentPath === 'C:\\' || currentPath === 'A:\\') return;
    const parts = currentPath.split('\\');
    if (parts.length <= 2) {
      navigate('C:\\');
    } else {
      navigate(parts.slice(0, -1).join('\\'));
    }
  };

  const openNode = (node: FileNode) => {
    audioSynth.playClick();
    if (node.type === 'folder') {
      navigate(node.path);
      return;
    }
    if (node.id === 'file_pipo_installer') {
      if (!gs.pipoInstalled) {
        gameState.installPipo();
        pipoAI.activate();
      } else {
        pipoAI.onTryUninstallOrClose();
      }
      return;
    }
    if (node.type === 'image') {
      windowManager.openWindow({
        appId: 'imgview',
        title: t.windows.imgview(node.name),
        icon: 'image',
        width: 520,
        height: 410,
        props: { imageNodeId: node.id },
      });
      pipoAI.onImageOpened(node.id);
      return;
    }
    if (
      node.type === 'text' ||
      node.type === 'secret' ||
      node.type === 'clone' ||
      node.type === 'patch'
    ) {
      windowManager.openWindow({
        appId: 'notepad',
        title: t.windows.notepadFile(node.name),
        icon: node.icon,
        width: 470,
        height: 360,
        props: { fileId: node.id },
      });
      pipoAI.onFileOpened(node.id);
      return;
    }
    if (node.type === 'core') {
      setDeleteFeedback(node.coreKey === 'voz' ? te.vozInUseInfo : te.coreInfo(node.name));
    }
  };

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (fileSystem.unlockSystemFolder(passwordInput)) {
      audioSynth.playPopup();
      setPasswordError('');
      setPasswordInput('');
      pipoAI.onFolderOpened('C:\\Sistema');
    } else {
      audioSynth.playError();
      setPasswordError(te.wrongPassword);
    }
  };

  const handleDeleteSelected = () => {
    if (!selectedNode) return;
    const res = fileSystem.deleteNode(selectedNode.id, { viaCmd: false, isFrozen });
    if (!res.ok) {
      audioSynth.playError();
      setDeleteFeedback(res.reason ?? t.desktop.cannotTrash);
      if (selectedNode.coreKey === 'voz') {
        pipoAI.say(te.vozExplorerPipoSay, 'angry', 5000);
      }
      return;
    }
    setSelectedId(null);
    setDodgeOffset({ x: 0, y: 0 });
    if (res.coreKey) {
      const count = gameState.onCoreFileDeleted(res.coreKey);
      pipoAI.onCoreDeleted(res.coreKey, count);
      setDeleteFeedback(te.coreDeletedFeedback(selectedNode.name, count));
    } else if (res.wasClone) {
      gameState.onCloneTrashed();
      pipoAI.onCloneTrashed();
      setDeleteFeedback(te.cloneDeletedFeedback(selectedNode.name));
    } else {
      audioSynth.playTrashCrush();
      setDeleteFeedback(te.fileDeletedFeedback(selectedNode.name));
    }
  };

  const handleDeleteHover = () => {
    if (!selectedNode || selectedNode.type !== 'core') return;
    if (isFrozen || gs.phase === 'phase1_friendly' || !gs.pipoInstalled) return;
    const shouldDodge =
      selectedNode.coreKey === 'memoria' ||
      (selectedNode.coreKey === 'corazon' && gs.controlPercent > 24 && Math.random() < 0.72);
    if (shouldDodge) {
      const nx = (Math.random() > 0.5 ? 1 : -1) * (50 + Math.floor(Math.random() * 65));
      const ny = (Math.random() > 0.5 ? -1 : 1) * (18 + Math.floor(Math.random() * 24));
      setDodgeOffset({ x: nx, y: ny });
      audioSynth.playPopup();
      if (Math.random() < 0.6) {
        pipoAI.say(t.pipo.dodgeDeleteSay, 'angry', 4200);
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== 'Delete' || !selectedNode || selectedNode.type === 'folder') return;
    if ((e.target as HTMLElement).tagName === 'INPUT') return;
    e.preventDefault();
    if (selectedNode.coreKey === 'memoria' && !isFrozen && gs.pipoInstalled) {
      audioSynth.playError();
      setDeleteFeedback(te.delKeyBlocked);
      pipoAI.say(te.delKeyPipoSay, 'angry', 4400);
      return;
    }
    handleDeleteSelected();
  };

  const handleFloppyTransfer = () => {
    if (!gs.pipoInstalled) {
      audioSynth.playError();
      setDeleteFeedback(te.floppyNotInstalled);
      return;
    }
    audioSynth.playDefragBeep();
    gameState.triggerFloppyEnding();
  };

  return (
    <div className="explorer-app" tabIndex={0} onKeyDown={handleKeyDown}>
      <div className="win98-toolbar">
        <button
          className="win98-btn"
          onClick={goUp}
          disabled={currentPath === 'C:\\' || currentPath === 'A:\\'}
        >
          {te.up}
        </button>
        <div className="explorer-address">
          <span>{te.address}</span>
          <input className="win98-input" value={currentPath} readOnly />
        </div>
        <button
          className="win98-btn danger-btn"
          disabled={!selectedNode || selectedNode.type === 'folder'}
          onMouseEnter={handleDeleteHover}
          onClick={handleDeleteSelected}
          style={{
            transform: isFrozen
              ? 'translate(0, 0)'
              : `translate(${dodgeOffset.x}px, ${dodgeOffset.y}px)`,
            transition: 'transform 0.09s ease-out',
            position: 'relative',
            zIndex: 5,
          }}
        >
          {te.deleteBtn}
        </button>
      </div>

      <div className="explorer-body">
        <aside className="explorer-sidebar">
          <div className="sidebar-title">{te.foldersTitle}</div>
          {quickFolders.map((f) => (
            <button
              key={f.path}
              className={`sidebar-item ${currentPath === f.path ? 'active' : ''}`}
              onClick={() => navigate(f.path)}
            >
              <RetroIcon kind={f.icon} size={16} />
              <span>{f.label}</span>
            </button>
          ))}
        </aside>

        <section className="explorer-content">
          {currentPath === 'A:\\' && (
            <div className="floppy-action-bar">
              <span>{te.floppyBanner}</span>
              <button className="win98-btn primary-install-btn" onClick={handleFloppyTransfer}>
                {te.floppyTransferBtn}
              </button>
            </div>
          )}

          {systemLocked ? (
            <form className="lock-panel" onSubmit={handleUnlock}>
              <RetroIcon kind="folder_locked" size={44} />
              <h3>{te.lockedTitle}</h3>
              <p>{te.lockedDesc}</p>
              <div className="lock-row">
                <input
                  className="win98-input"
                  type="text"
                  placeholder={te.passwordPlaceholder}
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  autoFocus
                />
                <button className="win98-btn" type="submit">
                  {te.unlockBtn}
                </button>
              </div>
              {passwordError && <div className="error-text">{passwordError}</div>}
              <small>{te.unlockCmdHint}</small>
            </form>
          ) : (
            <div className="file-grid">
              {items.length === 0 && <div className="empty-folder">{te.emptyFolder}</div>}
              {items.map((node) => {
                const displayName =
                  isCorrupted && node.corruptedName && !isFrozen ? node.corruptedName : node.name;
                const isSelected = selectedId === node.id;
                const highlightRealCore = isFrozen && node.type === 'core';
                const highlightFakeClone = isFrozen && node.type === 'clone';

                return (
                  <div
                    key={node.id}
                    className={`file-item ${isSelected ? 'selected' : ''} ${
                      highlightRealCore ? 'core-revealed' : ''
                    } ${highlightFakeClone ? 'clone-revealed' : ''}`}
                    draggable={node.type !== 'folder'}
                    onDragStart={(e) => {
                      e.dataTransfer.setData('text/plain', node.id);
                      gameState.setDraggingNode(node.id);
                    }}
                    onDragEnd={() => gameState.setDraggingNode(null)}
                    onClick={() => {
                      audioSynth.playClick();
                      setSelectedId(node.id);
                      setDodgeOffset({ x: 0, y: 0 });
                    }}
                    onDoubleClick={() => openNode(node)}
                  >
                    <RetroIcon kind={node.icon} size={32} />
                    <span className="file-label">{displayName}</span>
                    {highlightRealCore && <span className="badge-real">{te.badgeReal}</span>}
                    {highlightFakeClone && <span className="badge-fake">{te.badgeFake}</span>}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>

      <div className="win98-statusbar">
        <span>{te.objectsCount(items.length)}</span>
        <span className="status-msg">
          {deleteFeedback ?? (isFrozen ? te.statusFrozen : te.statusDefault)}
        </span>
      </div>
    </div>
  );
};
