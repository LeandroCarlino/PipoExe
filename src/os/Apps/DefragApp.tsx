import React, { useEffect, useState } from 'react';
import { audioSynth } from '../../game/AudioSynth';
import { gameState } from '../../game/GameState';
import { pipoAI } from '../../game/PipoAI';

type SectorState = 'clean' | 'corrupt' | 'quarantined';

const TOTAL_SECTORS = 50;
const CORRUPT_COUNT = 12;

function createInitialSectors(): SectorState[] {
  const arr: SectorState[] = Array(TOTAL_SECTORS).fill('clean');
  let placed = 0;
  while (placed < CORRUPT_COUNT) {
    const idx = Math.floor(Math.random() * TOTAL_SECTORS);
    if (arr[idx] === 'clean') {
      arr[idx] = 'corrupt';
      placed += 1;
    }
  }
  return arr;
}

export const DefragApp: React.FC = () => {
  const [sectors, setSectors] = useState<SectorState[]>(() => createInitialSectors());
  const [, setTick] = useState(0);

  useEffect(() => {
    return gameState.subscribe(() => setTick((t) => t + 1));
  }, []);

  const gs = gameState.getState();
  const td = gameState.t().defrag;
  const remaining = sectors.filter((s) => s === 'corrupt').length;
  const done = remaining === 0 || gs.defragCompleted;

  const handleSectorClick = (idx: number) => {
    if (sectors[idx] !== 'corrupt') return;
    audioSynth.playDefragBeep();
    audioSynth.playHddSeek();
    const next = [...sectors];
    next[idx] = 'quarantined';
    setSectors(next);
    gameState.onDefragSectorCleared();

    const left = next.filter((s) => s === 'corrupt').length;
    if (left === Math.floor(CORRUPT_COUNT / 2) && gs.pipoInstalled && !gameState.isFrozen()) {
      pipoAI.say(td.pipoPanicSay, 'angry', 4000);
    }
    if (left === 0) {
      gameState.onDefragCompleted();
    }
  };

  return (
    <div className="defrag-app">
      <div className="defrag-header">
        <strong>{td.title}</strong>
        <p>{td.subtitle}</p>
      </div>

      <div className="defrag-grid">
        {sectors.map((state, idx) => (
          <button
            key={idx}
            className={`defrag-block block-${state}`}
            onClick={() => handleSectorClick(idx)}
            disabled={state !== 'corrupt'}
            title={state === 'corrupt' ? 'PIPO_SECTOR' : ''}
          />
        ))}
      </div>

      <div className="defrag-legend">
        <span>
          <i className="leg-dot block-clean" /> {td.legendClean}
        </span>
        <span>
          <i className="leg-dot block-corrupt" /> {td.legendCorrupt}
        </span>
        <span>
          <i className="leg-dot block-quarantined" /> {td.legendQuarantined}
        </span>
      </div>

      <div className={`defrag-footer ${done ? 'defrag-done' : ''}`}>
        {done ? (
          <strong>{td.completedBanner}</strong>
        ) : (
          <>
            <strong>{td.corruptRemaining(remaining)}</strong>
            <span>{td.startNote}</span>
          </>
        )}
      </div>
    </div>
  );
};
