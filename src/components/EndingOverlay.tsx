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

function getSpeedrunRank(sec: number): string {
  if (sec < 180) return 'S';
  if (sec < 300) return 'A';
  if (sec < 480) return 'B';
  return 'C';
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
  const rank = getSpeedrunRank(elapsedSeconds);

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

  let titleBar = te.goodTitleBar;
  let titleClass = 'title-active';
  let overlayClass = 'ending-good';
  let heading = te.goodHeading;
  let body1 = te.goodBody;
  let body2: string | null = null;
  let label = te.goodLabel;
  let whisper: string | null = te.goodWhisper;
  let btnClass = '';

  if (ending === 'secret') {
    titleBar = te.secretTitleBar;
    titleClass = 'title-secret';
    overlayClass = 'ending-secret';
    heading = te.secretHeading;
    body1 = te.secretBody1;
    body2 = te.secretBody2;
    label = te.secretLabel;
    whisper = null;
    btnClass = 'heart-btn';
  } else if (ending === 'floppy') {
    titleBar = te.floppyTitleBar;
    overlayClass = 'ending-floppy';
    heading = te.floppyHeading;
    body1 = te.floppyBody1;
    body2 = te.floppyBody2;
    label = te.floppyLabel;
    whisper = null;
  } else if (ending === 'format') {
    titleBar = te.formatTitleBar;
    titleClass = 'title-popup';
    overlayClass = 'ending-format';
    heading = te.formatHeading;
    body1 = te.formatBody1;
    body2 = te.formatBody2;
    label = te.formatLabel;
    whisper = null;
  } else if (ending === 'repair') {
    titleBar = te.repairTitleBar;
    titleClass = 'title-repair';
    overlayClass = 'ending-repair';
    heading = te.repairHeading;
    body1 = te.repairBody1;
    body2 = te.repairBody2;
    label = te.repairLabel;
    whisper = null;
    btnClass = 'primary-install-btn';
  }

  return (
    <div className={`ending-overlay ${overlayClass}`}>
      <div className="win98-window ending-dialog">
        <div className={`win98-titlebar ${titleClass}`}>
          <div className="win98-title-left">
            <span className="win98-title-text">{titleBar}</span>
          </div>
        </div>
        <div className="ending-dialog-body">
          <h2>{heading}</h2>
          <p>{body1}</p>
          {body2 && <p>{body2}</p>}
          <div className="ending-stats">
            <div>
              <strong>{label}</strong>
            </div>
            <div>
              <strong>{te.statTime}</strong> {timeStr} — <strong>{te.statRank}</strong>{' '}
              <span className="rank-badge">{rank}</span>
            </div>
            <div>
              <strong>{te.statUnlocked}</strong> {unlockedCount}/6
            </div>
          </div>
          {whisper && (
            <p className="ending-whisper">
              <em>{whisper}</em>
            </p>
          )}
          <div className="ending-actions">
            <button className={`win98-btn ${btnClass}`} onClick={handleRestart}>
              {te.restartBtn}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
