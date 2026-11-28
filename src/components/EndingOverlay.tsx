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

const EndingCinematic: React.FC<{ ending: Exclude<EndingId, 'bad'> }> = ({ ending }) => {
  switch (ending) {
    case 'good':
      return (
        <svg viewBox="0 0 320 96" className="ending-cinematic-svg cine-good">
          <rect width="320" height="96" fill="#062929" />
          <line x1="16" y1="48" x2="304" y2="48" stroke="#7fffa8" strokeWidth="2" className="cine-beam" />
          <g className="cine-fade-pipo" transform="translate(135, 18)">
            <rect x="0" y="6" width="50" height="46" rx="10" fill="#7fffa8" stroke="#000" strokeWidth="2" opacity="0.65" />
            <rect x="9" y="14" width="32" height="22" rx="4" fill="#122922" />
            <rect x="15" y="21" width="5" height="6" fill="#7fffa8" />
            <rect x="30" y="21" width="5" height="6" fill="#7fffa8" />
          </g>
        </svg>
      );
    case 'secret':
      return (
        <svg viewBox="0 0 320 96" className="ending-cinematic-svg cine-secret">
          <defs>
            <linearGradient id="sunsetG" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ff9a9e" />
              <stop offset="100%" stopColor="#fad0c4" />
            </linearGradient>
          </defs>
          <rect width="320" height="96" fill="url(#sunsetG)" />
          <circle cx="160" cy="70" r="34" fill="#ffe680" opacity="0.75" />
          <text x="68" y="34" fill="#ff2a6d" fontSize="18" className="cine-float-heart">♥</text>
          <text x="236" y="42" fill="#ff2a6d" fontSize="16" className="cine-float-heart">♥</text>
          <g className="cine-bounce-pipo" transform="translate(135, 24)">
            <rect x="0" y="4" width="50" height="46" rx="10" fill="#ffb3d9" stroke="#000" strokeWidth="2" />
            <rect x="9" y="12" width="32" height="22" rx="4" fill="#2d1124" />
            <text x="14" y="27" fill="#ff4d88" fontSize="10">♥ ♥</text>
          </g>
        </svg>
      );
    case 'floppy':
      return (
        <svg viewBox="0 0 320 96" className="ending-cinematic-svg cine-floppy">
          <rect width="320" height="96" fill="#0d233d" />
          <g className="cine-floppy-eject" transform="translate(130, 14)">
            <path d="M0 0 H52 L60 8 V64 H0 Z" fill="#1b4f9c" stroke="#fff" strokeWidth="1.5" />
            <rect x="14" y="0" width="26" height="20" fill="#dcdcdc" />
            <rect x="10" y="32" width="40" height="24" fill="#fff" />
            <text x="14" y="47" fill="#000080" fontFamily="monospace" fontSize="9" fontWeight="bold">PIPO 98</text>
          </g>
        </svg>
      );
    case 'format':
      return (
        <svg viewBox="0 0 320 96" className="ending-cinematic-svg cine-format">
          <rect width="320" height="96" fill="#050505" />
          <text x="20" y="32" fill="#ff5252" fontFamily="monospace" fontSize="12">FORMAT C:\ 100% COMPLETE</text>
          <text x="20" y="54" fill="#5dff8b" fontFamily="monospace" fontSize="12">0 BYTES REMAINING</text>
          <text x="20" y="76" fill="#ffffff" fontFamily="monospace" fontSize="12" className="cine-blink-cursor">C:\&gt; _</text>
        </svg>
      );
    case 'repair':
      return (
        <svg viewBox="0 0 320 96" className="ending-cinematic-svg cine-repair">
          <rect width="320" height="96" fill="#062419" />
          <polyline
            points="10,48 60,48 80,22 100,72 120,48 200,48 220,28 240,68 260,48 310,48"
            fill="none"
            stroke="#5dff8b"
            strokeWidth="2.5"
            className="cine-pulse-wave"
          />
          <circle cx="282" cy="24" r="10" fill="#ffe680" />
          <circle cx="286" cy="22" r="8" fill="#062419" />
        </svg>
      );
  }
};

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
          <EndingCinematic ending={ending} />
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
