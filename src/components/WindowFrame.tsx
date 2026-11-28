import React, { useRef } from 'react';
import { audioSynth } from '../game/AudioSynth';
import { gameState } from '../game/GameState';
import { WindowState } from '../os/types';
import { windowManager } from '../os/WindowManager';
import { RetroIcon } from './RetroIcons';

interface WindowFrameProps {
  win: WindowState;
  isTop: boolean;
  children: React.ReactNode;
}

export const WindowFrame: React.FC<WindowFrameProps> = ({ win, isTop, children }) => {
  const dragRef = useRef<{
    startX: number;
    startY: number;
    winX: number;
    winY: number;
  } | null>(null);

  if (win.minimized) return null;

  const gs = gameState.getState();
  const leaveGhost = gs.controlPercent >= 40 && !gs.saveData.reduceGlitch;

  const handleTitleMouseDown = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('button')) return;
    e.preventDefault();
    windowManager.focusWindow(win.id);

    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      winX: win.x,
      winY: win.y,
    };

    const onMove = (ev: MouseEvent) => {
      if (!dragRef.current) return;
      const inverted = gameState.isCursorInverted();
      const mult = inverted ? -1 : 1;
      const dx = (ev.clientX - dragRef.current.startX) * mult;
      const dy = (ev.clientY - dragRef.current.startY) * mult;
      windowManager.moveWindow(
        win.id,
        dragRef.current.winX + dx,
        dragRef.current.winY + dy,
        leaveGhost
      );
    };

    const onUp = () => {
      dragRef.current = null;
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  };

  return (
    <div
      className={`win98-window ${win.isPopup ? 'win98-popup' : ''} ${
        win.hijacked ? 'win98-hijacked' : ''
      } ${isTop ? 'win-active' : 'win-inactive'}`}
      style={{
        left: `${win.x}px`,
        top: `${win.y}px`,
        width: `${win.width}px`,
        height: `${win.height}px`,
        zIndex: win.zIndex,
      }}
      onMouseDown={() => windowManager.focusWindow(win.id)}
    >
      <div
        className={`win98-titlebar ${isTop ? 'title-active' : 'title-inactive'} ${
          win.isPopup ? 'title-popup' : ''
        }`}
        onMouseDown={handleTitleMouseDown}
      >
        <div className="win98-title-left">
          <RetroIcon kind={win.icon} size={16} />
          <span className="win98-title-text">{win.title}</span>
        </div>
        <div className="win98-title-controls">
          {!win.isPopup && (
            <button
              className="win98-ctrl-btn"
              title={gameState.t().windows.minimize}
              onClick={(e) => {
                e.stopPropagation();
                audioSynth.playClick();
                windowManager.minimizeWindow(win.id);
              }}
            >
              _
            </button>
          )}
          <button
            className="win98-ctrl-btn"
            title={gameState.t().windows.close}
            onClick={(e) => {
              e.stopPropagation();
              audioSynth.playClick();
              windowManager.closeWindow(win.id);
            }}
          >
            ✕
          </button>
        </div>
      </div>

      <div className="win98-window-body">{children}</div>
    </div>
  );
};
