import React from 'react';
import { audioSynth } from '../game/AudioSynth';
import { gameState } from '../game/GameState';
import { pipoAI } from '../game/PipoAI';
import { EndingId } from '../os/types';

interface EndingOverlayProps {
  ending: EndingId;
  unlockedCount: number;
  elapsedSeconds: number;
}

export const EndingOverlay: React.FC<EndingOverlayProps> = ({
  ending,
  unlockedCount,
  elapsedSeconds,
}) => {
  const mins = Math.floor(elapsedSeconds / 60);
  const secs = Math.floor(elapsedSeconds % 60);
  const timeStr = `${mins}m ${String(secs).padStart(2, '0')}s`;
  const te = gameState.t().endings;

  const handleRestart = () => {
    audioSynth.playClick();
    gameState.resetGame();
    pipoAI.reset();
  };

  if (ending === 'bad') {
    return (
      <div className="ending-overlay ending-bsod">
        <div className="bsod-box">
          <div className="bsod-badge">{te.bsodBadge}</div>
          <p>{te.bsodMain}</p>
          <pre className="bsod-ascii">{te.bsodAscii}</pre>
          <ul>
            <li>{te.bsodBullet1}</li>
            <li>{te.bsodBullet2}</li>
            <li>{te.bsodBullet3(unlockedCount)}</li>
          </ul>
          <p className="bsod-hint">{te.bsodHint}</p>
          <button className="win98-btn bsod-restart" onClick={handleRestart}>
            {te.bsodRestart}
          </button>
        </div>
      </div>
    );
  }

  if (ending === 'good') {
    return (
      <div className="ending-overlay ending-good">
        <div className="win98-window ending-dialog">
          <div className="win98-titlebar title-active">
            <div className="win98-title-left">
              <span className="win98-title-text">{te.goodTitleBar}</span>
            </div>
          </div>
          <div className="ending-dialog-body">
            <h2>{te.goodHeading}</h2>
            <p>{te.goodBody}</p>
            <div className="ending-stats">
              <div>
                <strong>{te.goodLabel}</strong>
              </div>
              <div>
                <strong>{te.statTime}</strong> {timeStr}
              </div>
              <div>
                <strong>{te.statUnlocked}</strong> {unlockedCount}/3
              </div>
            </div>
            <p className="ending-whisper">
              <em>{te.goodWhisper}</em>
            </p>
            <div className="ending-actions">
              <button className="win98-btn" onClick={handleRestart}>
                {te.goodRestart}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="ending-overlay ending-secret">
      <div className="win98-window ending-dialog secret-dialog">
        <div className="win98-titlebar title-secret">
          <div className="win98-title-left">
            <span className="win98-title-text">{te.secretTitleBar}</span>
          </div>
        </div>
        <div className="ending-dialog-body">
          <h2>{te.secretHeading}</h2>
          <p>{te.secretBody1}</p>
          <p>{te.secretBody2}</p>
          <div className="ending-stats">
            <div>
              <strong>{te.secretLabel}</strong>
            </div>
            <div>
              <strong>{te.statTime}</strong> {timeStr}
            </div>
            <div>
              <strong>{te.statUnlocked}</strong> {unlockedCount}/3
            </div>
          </div>
          <div className="ending-actions">
            <button className="win98-btn heart-btn" onClick={handleRestart}>
              {te.secretRestart}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
