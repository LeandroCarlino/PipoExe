import React, { useEffect, useRef, useState } from 'react';
import { audioSynth } from '../../game/AudioSynth';
import { gameState } from '../../game/GameState';
import { pipoAI } from '../../game/PipoAI';

const PALETTE = ['#000000', '#ffffff', '#ff2a6d', '#ffe640', '#2ecc71', '#1e88e5', '#9b59b6'];

export const PaintApp: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawingRef = useRef(false);
  const [color, setColor] = useState('#1e88e5');
  const [eraser, setEraser] = useState(false);
  const [blueprintLoaded, setBlueprintLoaded] = useState(false);
  const [uvActive, setUvActive] = useState(false);
  const [, setTick] = useState(0);

  useEffect(() => {
    const u1 = gameState.subscribe(() => setTick((t) => t + 1));
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
    }
    return () => {
      u1();
    };
  }, []);

  const gs = gameState.getState();
  const tp = gameState.t3().paint;

  const paintPoint = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * canvas.width;
    const y = ((e.clientY - rect.top) / rect.height) * canvas.height;
    ctx.fillStyle = eraser ? '#ffffff' : color;
    ctx.beginPath();
    ctx.arc(x, y, eraser ? 9 : 4, 0, Math.PI * 2);
    ctx.fill();
  };

  const handleClear = () => {
    audioSynth.playClick();
    setBlueprintLoaded(false);
    setUvActive(false);
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (canvas && ctx) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
  };

  const handleLoadBlueprint = () => {
    audioSynth.playHddSeek();
    setBlueprintLoaded(true);
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    ctx.fillStyle = '#081b26';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = '#05d9e8';
    ctx.lineWidth = 2;
    ctx.strokeRect(110, 26, 170, 130);
    ctx.strokeRect(130, 46, 130, 75);
    ctx.fillStyle = '#7fffa8';
    ctx.font = 'bold 12px monospace';
    ctx.fillText('PIPO-98 SCHEMATIC', 132, 20);
    ctx.fillText('CORE: CORAZON / MEMORIA / VOZ', 82, 178);
  };

  const handleShowToPipo = () => {
    audioSynth.playClick();
    if (!gs.paintDecoded) {
      gameState.markPaintDecoded();
    }
    pipoAI.onPaintShown();
  };

  return (
    <div className="paint-app">
      <div className="win98-toolbar paint-toolbar">
        <button
          className={`win98-btn ${!eraser ? 'locale-active' : ''}`}
          onClick={() => {
            audioSynth.playClick();
            setEraser(false);
          }}
        >
          {tp.brush}
        </button>
        <button
          className={`win98-btn ${eraser ? 'locale-active' : ''}`}
          onClick={() => {
            audioSynth.playClick();
            setEraser(true);
          }}
        >
          {tp.eraser}
        </button>
        <button className="win98-btn" onClick={handleClear}>
          {tp.clear}
        </button>
        <button className="win98-btn" onClick={handleLoadBlueprint}>
          {tp.loadBlueprint}
        </button>
        <button
          className={`win98-btn ${uvActive ? 'locale-active' : ''}`}
          disabled={!blueprintLoaded}
          onClick={() => {
            audioSynth.playClick();
            setUvActive((v) => !v);
          }}
        >
          {tp.uvToggle}
        </button>
      </div>

      <div className="paint-palette">
        {PALETTE.map((c) => (
          <button
            key={c}
            className={`palette-swatch ${color === c && !eraser ? 'selected' : ''}`}
            style={{ background: c }}
            onClick={() => {
              setEraser(false);
              setColor(c);
            }}
          />
        ))}
        <button
          className="win98-btn heart-btn paint-show-btn"
          onClick={handleShowToPipo}
        >
          {gs.paintDecoded ? tp.shownOnce : tp.showPipo}
        </button>
      </div>

      <div className="paint-canvas-wrap">
        <canvas
          ref={canvasRef}
          width={390}
          height={200}
          className={`paint-canvas ${uvActive ? 'uv-active' : ''}`}
          onMouseDown={(e) => {
            drawingRef.current = true;
            paintPoint(e);
          }}
          onMouseMove={(e) => {
            if (drawingRef.current) paintPoint(e);
          }}
          onMouseUp={() => {
            drawingRef.current = false;
          }}
          onMouseLeave={() => {
            drawingRef.current = false;
          }}
        />
        {uvActive && blueprintLoaded && (
          <div className="paint-uv-overlay">{tp.uvBanner(gs.activePassword)}</div>
        )}
      </div>
    </div>
  );
};
