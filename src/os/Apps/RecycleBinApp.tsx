import React, { useEffect, useState } from 'react';
import { RetroIcon } from '../../components/RetroIcons';
import { audioSynth } from '../../game/AudioSynth';
import { gameState } from '../../game/GameState';
import { fileSystem } from '../FileSystem';

export const RecycleBinApp: React.FC = () => {
  const [, setTick] = useState(0);

  useEffect(() => {
    const u1 = fileSystem.subscribe(() => setTick((t) => t + 1));
    const u2 = gameState.subscribe(() => setTick((t) => t + 1));
    return () => {
      u1();
      u2();
    };
  }, []);

  const items = fileSystem.getRecycleBinItems();
  const tr = gameState.t().recycle;

  const handleEmpty = () => {
    const purged = fileSystem.emptyRecycleBin();
    if (purged > 0) {
      audioSynth.playTrashCrush();
    } else {
      audioSynth.playClick();
    }
  };

  return (
    <div className="recycle-app">
      <div className="win98-toolbar">
        <button className="win98-btn" onClick={handleEmpty} disabled={items.length === 0}>
          {tr.emptyBtn}
        </button>
        <span className="recycle-tip">{tr.tip}</span>
      </div>

      <div className="recycle-list">
        {items.length === 0 ? (
          <div className="empty-folder">{tr.emptyMsg}</div>
        ) : (
          items.map((node) => (
            <div key={node.id} className="recycle-row">
              <RetroIcon kind={node.icon} size={20} />
              <span className="recycle-name">{node.name}</span>
              <span className="recycle-origin">{node.parentPath}</span>
              <span className="recycle-tag">
                {node.type === 'core'
                  ? tr.tagCore
                  : node.type === 'clone'
                  ? tr.tagClone
                  : tr.tagFile}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
