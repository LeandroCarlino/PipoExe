import React, { useEffect, useState } from 'react';
import { RetroIcon } from '../../components/RetroIcons';
import { audioSynth } from '../../game/AudioSynth';
import { gameState } from '../../game/GameState';
import { pipoAI } from '../../game/PipoAI';
import { windowManager } from '../WindowManager';

interface InstallerAppProps {
  windowId: string;
}

export const InstallerApp: React.FC<InstallerAppProps> = ({ windowId }) => {
  const [progress, setProgress] = useState(0);
  const [installing, setInstalling] = useState(false);
  const [, setTick] = useState(0);

  useEffect(() => {
    return gameState.subscribe(() => setTick((t) => t + 1));
  }, []);

  const gs = gameState.getState();
  const ti = gameState.t().installer;

  const startInstall = () => {
    if (installing || gs.pipoInstalled) return;
    audioSynth.playClick();
    setInstalling(true);
    let p = 0;
    const timer = window.setInterval(() => {
      p += 18 + Math.floor(Math.random() * 14);
      if (p >= 100) {
        setProgress(100);
        window.clearInterval(timer);
        window.setTimeout(() => {
          gameState.installPipo();
          pipoAI.activate();
          windowManager.closeWindow(windowId);
        }, 280);
      } else {
        setProgress(p);
      }
    }, 120);
  };

  const handleUninstallAttempt = () => {
    audioSynth.playError();
    pipoAI.onTryUninstallOrClose();
  };

  return (
    <div className="installer-app">
      <div className="installer-banner">
        <RetroIcon kind="pipo" size={48} />
        <div>
          <h3>{ti.title}</h3>
          <p>{ti.subtitle}</p>
        </div>
      </div>

      {!gs.pipoInstalled ? (
        <div className="installer-body">
          <p>{ti.welcome}</p>
          <p className="installer-note">{ti.note}</p>

          {installing && (
            <div className="win98-progress">
              <div className="win98-progress-fill" style={{ width: `${progress}%` }} />
            </div>
          )}

          <div className="installer-actions">
            <button
              className="win98-btn primary-install-btn"
              onClick={startInstall}
              disabled={installing}
            >
              {installing ? ti.installing(progress) : ti.installBtn}
            </button>
            <button
              className="win98-btn"
              onClick={() => {
                audioSynth.playClick();
                windowManager.closeWindow(windowId);
              }}
              disabled={installing}
            >
              {ti.cancelBtn}
            </button>
          </div>
        </div>
      ) : (
        <div className="installer-body">
          <p>
            <strong>{ti.alreadyInstalled}</strong>
          </p>
          <p className="error-text">{ti.uninstallBlocked}</p>
          <div className="installer-actions">
            <button className="win98-btn danger-btn" onClick={handleUninstallAttempt}>
              {ti.uninstallBtn}
            </button>
            <button
              className="win98-btn"
              onClick={() => {
                audioSynth.playClick();
                windowManager.closeWindow(windowId);
              }}
            >
              {ti.closeBtn}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
