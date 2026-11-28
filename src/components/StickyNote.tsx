import React, { useEffect, useState } from 'react';
import { audioSynth } from '../game/AudioSynth';
import { gameState } from '../game/GameState';
import { fileSystem } from '../os/FileSystem';

export const StickyNote: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [, setTick] = useState(0);

  useEffect(() => {
    const u1 = gameState.subscribe(() => setTick((t) => t + 1));
    const u2 = fileSystem.subscribe(() => setTick((t) => t + 1));
    return () => {
      u1();
      u2();
    };
  }, []);

  const gs = gameState.getState();
  if (gs.ending) return null;

  const ts = gameState.t().sticky;
  const sysUnlocked = fileSystem.isSystemUnlocked();
  const pipoMad = gs.phase === 'phase3_panic' || gs.phase === 'phase4_boss';

  const flags = [
    gs.pipoInstalled,
    gs.docsExplored,
    gs.coreDeleted.corazon,
    sysUnlocked,
    gs.coreDeleted.memoria,
    gs.coreDeleted.voz,
  ];

  const completed = flags.filter(Boolean).length;
  const taskTexts = ts.tasks(gs.activePassword);

  return (
    <aside
      className={`sticky-note ${collapsed ? 'sticky-collapsed' : ''}`}
      onClick={(e) => e.stopPropagation()}
    >
      <div className="sticky-header">
        <span>{ts.title(completed, flags.length)}</span>
        <button
          className="sticky-toggle"
          title={collapsed ? ts.expandTip : ts.collapseTip}
          onClick={() => {
            audioSynth.playClick();
            setCollapsed((c) => !c);
          }}
        >
          {collapsed ? '+' : '−'}
        </button>
      </div>

      {!collapsed && (
        <div className="sticky-body">
          <ul>
            {taskTexts.map((text, idx) => (
              <li key={idx} className={flags[idx] ? 'task-done' : ''}>
                <span>{flags[idx] ? '☑' : '☐'}</span>
                <span>{text}</span>
              </li>
            ))}
          </ul>
          {pipoMad && <div className="sticky-scribble">{ts.scribble}</div>}
        </div>
      )}
    </aside>
  );
};
