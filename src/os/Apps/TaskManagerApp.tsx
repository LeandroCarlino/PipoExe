import React, { useEffect, useState } from 'react';
import { audioSynth } from '../../game/AudioSynth';
import { gameState } from '../../game/GameState';
import { pipoAI } from '../../game/PipoAI';
import { fileSystem } from '../FileSystem';

export const TaskManagerApp: React.FC = () => {
  const [cpuHistory, setCpuHistory] = useState<number[]>(() => Array(28).fill(12));
  const [, setTick] = useState(0);

  useEffect(() => {
    const u1 = gameState.subscribe(() => setTick((t) => t + 1));
    const interval = window.setInterval(() => {
      const gs = gameState.getState();
      const frozen = gameState.isFrozen();
      let nextCpu = 8 + Math.random() * 7;
      if (gs.pipoInstalled) {
        if (frozen) {
          nextCpu = 4 + Math.random() * 4;
        } else {
          nextCpu = Math.min(
            99,
            24 + gs.controlPercent * 0.72 + (Math.random() - 0.35) * 16
          );
        }
      }
      setCpuHistory((prev) => [...prev.slice(1), Math.round(nextCpu)]);
      setTick((t) => t + 1);
    }, 350);

    return () => {
      u1();
      window.clearInterval(interval);
    };
  }, []);

  const gs = gameState.getState();
  const tm = gameState.t().taskmgr;
  const now = Date.now();
  const frozenMs = gameState.getFreezeRemainingMs(now);
  const cooldownMs = gameState.getFreezeCooldownMs(now);
  const freezeDurationLabel = gameState.getFreezeDurationSeconds().toFixed(1);
  const isFrozen = frozenMs > 0;
  const canFreeze = gs.pipoInstalled && !gs.ending && cooldownMs === 0;
  const currentCpu = cpuHistory[cpuHistory.length - 1] ?? 10;
  const clonesCount = fileSystem.getActiveClonesCount();

  const handleFreeze = () => {
    if (!canFreeze) {
      audioSynth.playError();
      return;
    }
    if (gameState.freezePipo()) {
      pipoAI.onFrozen();
    }
  };

  const handleKillAttempt = () => {
    audioSynth.playError();
    if (!gs.pipoInstalled) return;
    gameState.escalateToSuspicious();
    pipoAI.say(tm.killAttemptPipoSay, 'angry', 4800);
  };

  const polyPoints = cpuHistory
    .map((val, idx) => {
      const x = (idx / (cpuHistory.length - 1)) * 260;
      const y = 74 - (val / 100) * 68;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <div className="taskmgr-app">
      <div className="taskmgr-top">
        <div className="cpu-graph-box">
          <div className="cpu-label">
            <span>{tm.cpuUsage}</span>
            <strong style={{ color: currentCpu > 70 ? '#ff5252' : '#00ff66' }}>
              {currentCpu}%
            </strong>
          </div>
          <svg viewBox="0 0 260 76" className="cpu-svg">
            <line x1="0" y1="20" x2="260" y2="20" stroke="#0c3d0c" strokeWidth="1" />
            <line x1="0" y1="40" x2="260" y2="40" stroke="#0c3d0c" strokeWidth="1" />
            <line x1="0" y1="60" x2="260" y2="60" stroke="#0c3d0c" strokeWidth="1" />
            <polyline
              fill="none"
              stroke={isFrozen ? '#66e0ff' : currentCpu > 70 ? '#ff4444' : '#00ff66'}
              strokeWidth="2"
              points={polyPoints}
            />
          </svg>
        </div>

        <div className="freeze-panel">
          <div className="freeze-status">
            {isFrozen ? (
              <span className="frozen-badge">
                {tm.frozenBadge((frozenMs / 1000).toFixed(1))}
              </span>
            ) : cooldownMs > 0 ? (
              <span className="cooldown-badge">
                {tm.cooldownBadge((cooldownMs / 1000).toFixed(1))}
              </span>
            ) : (
              <span className="ready-badge">{tm.readyBadge}</span>
            )}
          </div>
          <button
            className="win98-btn freeze-btn"
            disabled={!canFreeze}
            onClick={handleFreeze}
          >
            {tm.freezeBtn(freezeDurationLabel)}
          </button>
          <p className="freeze-hint">{tm.freezeHint}</p>
        </div>
      </div>

      <div className="process-table-wrap">
        <table className="process-table">
          <thead>
            <tr>
              <th>{tm.colProcess}</th>
              <th>{tm.colCpu}</th>
              <th>{tm.colStatus}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>SYSTEM.KERNEL</td>
              <td>2%</td>
              <td>{tm.statusNormal}</td>
            </tr>
            <tr>
              <td>EXPLORER.EXE</td>
              <td>5%</td>
              <td>{tm.statusActive}</td>
            </tr>
            {gs.pipoInstalled && (
              <tr className={isFrozen ? 'proc-frozen' : 'proc-danger'}>
                <td>
                  <strong>PIPO.EXE</strong>
                </td>
                <td>{isFrozen ? '0%' : `${Math.max(12, currentCpu - 7)}%`}</td>
                <td>
                  {isFrozen
                    ? tm.statusFrozen
                    : gs.phase === 'phase4_boss'
                    ? tm.statusCritical
                    : tm.statusHijacking}
                </td>
              </tr>
            )}
            {clonesCount > 0 && (
              <tr className="proc-warn">
                <td>PIPO_CLONE.DLL (x{clonesCount})</td>
                <td>{clonesCount * 4}%</td>
                <td>{tm.statusClones}</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="taskmgr-footer">
        <span>{tm.footer(gameState.getDeletedCoresCount(), Math.round(gs.controlPercent))}</span>
        <button className="win98-btn" onClick={handleKillAttempt}>
          {tm.endTaskBtn}
        </button>
      </div>
    </div>
  );
};
