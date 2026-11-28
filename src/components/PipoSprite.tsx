import React, { useEffect, useState } from 'react';
import { gameState } from '../game/GameState';
import { pipoAI } from '../game/PipoAI';
import { PipoMood } from '../os/types';

const BODY_COLORS: Record<PipoMood, { shell: string; screen: string; glow: string }> = {
  happy: { shell: '#7fffa8', screen: '#122922', glow: '#7fffa8' },
  confused: { shell: '#b8f28b', screen: '#1e2818', glow: '#d4ff66' },
  sad: { shell: '#89c4f4', screen: '#132236', glow: '#6bb9f0' },
  angry: { shell: '#ff7b7b', screen: '#2b0d0d', glow: '#ff3b3b' },
  glitch: { shell: '#ff2a6d', screen: '#16001e', glow: '#05d9e8' },
  frozen: { shell: '#a6e9ff', screen: '#0b2f45', glow: '#66e0ff' },
  love: { shell: '#ffb3d9', screen: '#2d1124', glow: '#ff70a6' },
};

export const PipoSprite: React.FC = () => {
  const [mouse, setMouse] = useState({ x: 500, y: 300 });
  const [, setTick] = useState(0);

  useEffect(() => {
    const u1 = pipoAI.subscribe(() => setTick((t) => t + 1));
    const u2 = gameState.subscribe(() => setTick((t) => t + 1));
    const onMove = (e: MouseEvent) => {
      setMouse({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', onMove);
    return () => {
      u1();
      u2();
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  const pipo = pipoAI.getState();
  const gs = gameState.getState();

  if (!pipo.visible || gs.ending === 'good' || gs.ending === 'bad') {
    return null;
  }

  const palette = BODY_COLORS[pipo.mood];
  const reduceGlitch = gs.saveData.reduceGlitch;
  const isGlitch = pipo.mood === 'glitch' && !reduceGlitch;
  const isAngry = pipo.mood === 'angry';
  const isFrozen = pipo.mood === 'frozen';
  const isDancing = gameState.isPipoDancing();

  // Squash & stretch + tilt from live velocity
  const speedMag = Math.min(18, Math.hypot(pipo.vx, pipo.vy));
  const stretchX = isFrozen ? 1 : 1 + speedMag * 0.012;
  const squashY = isFrozen ? 1 : 1 - speedMag * 0.009;
  const tiltDeg = isFrozen ? 0 : Math.max(-10, Math.min(10, pipo.vx * 0.65));

  // Keep speech bubble inside viewport
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1024;
  const bubbleOnLeft = pipo.x > vw - 290;
  const bubbleBelow = pipo.y < 195;

  // Eye-tracking vector toward mouse cursor (compensated when SVG is horizontally flipped)
  const rawDx = mouse.x - pipo.x;
  const rawDy = mouse.y - pipo.y;
  const dist = Math.max(1, Math.hypot(rawDx, rawDy));
  const lookScale = isFrozen ? 0 : Math.min(2.6, dist / 90);
  const flipSign = pipo.facing === 'right' ? -1 : 1;
  const eyeX = (rawDx / dist) * lookScale * flipSign;
  const eyeY = (rawDy / dist) * lookScale;

  return (
    <>
      {pipo.rogueCursor.active && (
        <div
          className="rogue-pipo-cursor"
          style={{
            left: `${Math.round(pipo.rogueCursor.x)}px`,
            top: `${Math.round(pipo.rogueCursor.y)}px`,
          }}
          aria-hidden="true"
        >
          <svg width="24" height="24" viewBox="0 0 24 24">
            <polygon
              points="2,2 2,20 7,15 11,22 14,20 10,13 17,13"
              fill="#ff2a6d"
              stroke="#000"
              strokeWidth="1.6"
            />
          </svg>
          <span>{pipo.rogueCursor.label}</span>
        </div>
      )}

      <div
        className={`pipo-actor mood-${pipo.mood} ${isGlitch ? 'pipo-glitch-anim' : ''} ${
          isDancing ? 'pipo-dance-anim' : ''
        }`}
        style={{
          left: `${Math.round(pipo.x)}px`,
          top: `${Math.round(pipo.y + pipo.bobOffset)}px`,
        }}
      >
        {pipo.showBubble && pipo.displayedText && (
          <div
            className={`pipo-bubble ${bubbleOnLeft ? 'bubble-left' : 'bubble-right'} ${
              bubbleBelow ? 'bubble-below' : ''
            } ${isAngry || pipo.mood === 'glitch' ? 'bubble-danger' : ''}`}
          >
            <div className="pipo-bubble-header">
              <span>PIPO.EXE</span>
              {gs.phase === 'phase1_friendly' && (
                <button
                  className="bubble-close"
                  title={gameState.t().pipo.closeBubbleTitle}
                  onClick={(e) => {
                    e.stopPropagation();
                    pipoAI.onTryUninstallOrClose();
                  }}
                >
                  ×
                </button>
              )}
            </div>
            <div className="pipo-bubble-text">{pipo.displayedText}</div>
          </div>
        )}

        <div
          className="pipo-body-hit"
          onClick={(e) => {
            e.stopPropagation();
            pipoAI.onPipoClicked();
          }}
          title={gameState.t().pipo.tooltip}
          style={{
            transform: `rotate(${tiltDeg.toFixed(1)}deg) scale(${stretchX.toFixed(3)}, ${squashY.toFixed(3)})`,
            transition: 'transform 0.08s linear',
          }}
        >
          <svg
            width="94"
            height="104"
            viewBox="0 0 94 104"
            className="pipo-svg"
            style={{
              transform: pipo.facing === 'right' ? 'scaleX(-1)' : 'scaleX(1)',
            }}
          >
            {/* Antenna */}
            <line
              x1="47"
              y1="8"
              x2="47"
              y2="24"
              stroke="#000"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <circle
              cx="47"
              cy="8"
              r="6"
              fill={
                isAngry || pipo.mood === 'glitch'
                  ? '#ff2244'
                  : isFrozen
                  ? '#99f0ff'
                  : '#ffe640'
              }
              stroke="#000"
              strokeWidth="2.5"
            />

            {/* Glitch devil horns */}
            {(pipo.mood === 'glitch' || isAngry) && (
              <>
                <polygon points="18,28 8,10 29,22" fill="#2b0014" stroke="#000" strokeWidth="2" />
                <polygon points="76,28 86,10 65,22" fill="#2b0014" stroke="#000" strokeWidth="2" />
              </>
            )}

            {/* Floating hands */}
            <ellipse
              cx="10"
              cy={pipo.hijackingWindowId ? 44 : 62}
              rx="7"
              ry="6"
              fill={palette.shell}
              stroke="#000"
              strokeWidth="2.5"
            />
            <ellipse
              cx="84"
              cy={pipo.hijackingWindowId ? 44 : 62}
              rx="7"
              ry="6"
              fill={palette.shell}
              stroke="#000"
              strokeWidth="2.5"
            />

            {/* Main CRT torso */}
            <rect
              x="16"
              y="22"
              width="62"
              height="64"
              rx="14"
              fill={palette.shell}
              stroke="#000"
              strokeWidth="3"
            />
            <path
              d="M24 27 H70"
              stroke="rgba(255,255,255,0.65)"
              strokeWidth="3"
              strokeLinecap="round"
            />

            {/* Face CRT Screen */}
            <rect
              x="24"
              y="32"
              width="46"
              height="36"
              rx="6"
              fill={palette.screen}
              stroke="#000"
              strokeWidth="2.5"
            />

            {/* Facial Expressions with live eye-tracking */}
            {pipo.mood === 'happy' && (
              <>
                <g transform={`translate(${eyeX.toFixed(1)}, ${eyeY.toFixed(1)})`}>
                  <rect x="33" y="42" width="7" height="10" rx="2" fill={palette.glow} />
                  <rect x="54" y="42" width="7" height="10" rx="2" fill={palette.glow} />
                  <circle cx="35" cy="44" r="1.6" fill="#fff" />
                  <circle cx="56" cy="44" r="1.6" fill="#fff" />
                </g>
                <rect x="29" y="53" width="5" height="3" rx="1" fill="#ff8fb1" opacity="0.85" />
                <rect x="60" y="53" width="5" height="3" rx="1" fill="#ff8fb1" opacity="0.85" />
                <path
                  d={pipo.isTalking ? 'M39 56 Q47 64 55 56 Z' : 'M39 57 Q47 63 55 57'}
                  stroke={palette.glow}
                  strokeWidth="2.8"
                  fill={pipo.isTalking ? palette.glow : 'none'}
                  strokeLinecap="round"
                />
              </>
            )}

            {pipo.mood === 'confused' && (
              <>
                <g transform={`translate(${eyeX.toFixed(1)}, ${eyeY.toFixed(1)})`}>
                  <rect x="33" y="43" width="7" height="8" rx="1" fill={palette.glow} />
                  <rect x="54" y="40" width="7" height="11" rx="1" fill={palette.glow} />
                </g>
                <line x1="31" y1="39" x2="41" y2="41" stroke={palette.glow} strokeWidth="2" />
                <path
                  d="M40 58 Q45 55 50 58 T56 57"
                  stroke={palette.glow}
                  strokeWidth="2.5"
                  fill="none"
                  strokeLinecap="round"
                />
              </>
            )}

            {pipo.mood === 'sad' && (
              <>
                <g transform={`translate(${eyeX.toFixed(1)}, ${eyeY.toFixed(1)})`}>
                  <rect x="33" y="44" width="7" height="8" rx="2" fill={palette.glow} />
                  <rect x="54" y="44" width="7" height="8" rx="2" fill={palette.glow} />
                </g>
                <rect x="35" y="53" width="3" height="7" rx="1" fill="#bfe6ff" />
                <rect x="56" y="53" width="3" height="7" rx="1" fill="#bfe6ff" />
                <path
                  d="M40 61 Q47 55 54 61"
                  stroke={palette.glow}
                  strokeWidth="2.5"
                  fill="none"
                  strokeLinecap="round"
                />
              </>
            )}

            {pipo.mood === 'angry' && (
              <>
                <g transform={`translate(${eyeX.toFixed(1)}, ${eyeY.toFixed(1)})`}>
                  <polygon points="31,41 42,46 31,50" fill="#ff3b3b" />
                  <polygon points="63,41 52,46 63,50" fill="#ff3b3b" />
                </g>
                <path
                  d="M36 59 L41 55 L47 59 L53 55 L58 59"
                  stroke="#ff3b3b"
                  strokeWidth="2.8"
                  fill="none"
                  strokeLinejoin="miter"
                />
              </>
            )}

            {pipo.mood === 'glitch' && (
              <>
                <rect x="30" y="40" width="11" height="11" fill="#05d9e8" />
                <rect
                  x={(33 + eyeX).toFixed(1)}
                  y={(43 + eyeY).toFixed(1)}
                  width="5"
                  height="5"
                  fill="#000"
                />
                <rect x="53" y="43" width="11" height="8" fill="#ff2a6d" />
                <rect
                  x={(56 + eyeX).toFixed(1)}
                  y={(45 + eyeY).toFixed(1)}
                  width="4"
                  height="4"
                  fill="#fff"
                />
                <rect x="33" y="56" width="28" height="6" fill="#ff2a6d" />
                <line
                  x1="36"
                  y1="59"
                  x2="58"
                  y2="59"
                  stroke="#000"
                  strokeWidth="2"
                  strokeDasharray="3 3"
                />
              </>
            )}

            {pipo.mood === 'frozen' && (
              <>
                <line x1="33" y1="42" x2="41" y2="50" stroke="#99f0ff" strokeWidth="2.8" />
                <line x1="41" y1="42" x2="33" y2="50" stroke="#99f0ff" strokeWidth="2.8" />
                <line x1="53" y1="42" x2="61" y2="50" stroke="#99f0ff" strokeWidth="2.8" />
                <line x1="61" y1="42" x2="53" y2="50" stroke="#99f0ff" strokeWidth="2.8" />
                <line x1="39" y1="58" x2="55" y2="58" stroke="#99f0ff" strokeWidth="2.5" />
              </>
            )}

            {pipo.mood === 'love' && (
              <>
                <path
                  d="M36 51 L31 46 C29 44 31 41 34 42 L36 44 L38 42 C41 41 43 44 41 46 Z"
                  fill="#ff4d88"
                />
                <path
                  d="M58 51 L53 46 C51 44 53 41 56 42 L58 44 L60 42 C63 41 65 44 63 46 Z"
                  fill="#ff4d88"
                />
                <path
                  d="M39 56 Q47 64 55 56"
                  stroke="#ff70a6"
                  strokeWidth="2.8"
                  fill="none"
                  strokeLinecap="round"
                />
              </>
            )}

            {/* Cool 90s Pixel Sunglasses (Konami Code Easter Egg) */}
            {gs.coolPipoMode && (
              <g>
                <rect x="27" y="40" width="16" height="9" rx="1" fill="#111" stroke="#fff" strokeWidth="1.2" />
                <rect x="51" y="40" width="16" height="9" rx="1" fill="#111" stroke="#fff" strokeWidth="1.2" />
                <line x1="43" y1="43" x2="51" y2="43" stroke="#fff" strokeWidth="2" />
                <line x1="29" y1="42" x2="34" y2="42" stroke="#05d9e8" strokeWidth="1.6" />
                <line x1="53" y1="42" x2="58" y2="42" stroke="#05d9e8" strokeWidth="1.6" />
              </g>
            )}

            {/* Status LEDs */}
            <circle
              cx="34"
              cy="76"
              r="3"
              fill={isAngry || pipo.mood === 'glitch' ? '#ff2222' : '#00d964'}
              stroke="#000"
              strokeWidth="1.5"
            />
            <rect x="44" y="74" width="20" height="4" rx="2" fill="#333" />

            {/* Feet */}
            <rect
              x="28"
              y="86"
              width="12"
              height="10"
              rx="4"
              fill={palette.shell}
              stroke="#000"
              strokeWidth="2.5"
            />
            <rect
              x="54"
              y="86"
              width="12"
              height="10"
              rx="4"
              fill={palette.shell}
              stroke="#000"
              strokeWidth="2.5"
            />

            {/* Ice crystal cage when Frozen */}
            {isFrozen && (
              <polygon
                points="10,20 47,6 84,20 88,88 47,98 6,88"
                fill="rgba(130, 235, 255, 0.28)"
                stroke="#aef4ff"
                strokeWidth="2.5"
                strokeDasharray="6 3"
              />
            )}
          </svg>
        </div>
      </div>
    </>
  );
};
