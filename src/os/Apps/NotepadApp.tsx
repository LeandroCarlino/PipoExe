import React, { useEffect, useState } from 'react';
import { audioSynth } from '../../game/AudioSynth';
import { gameState } from '../../game/GameState';
import { pipoAI } from '../../game/PipoAI';
import { fileSystem } from '../FileSystem';

interface NotepadAppProps {
  fileId?: string;
}

export const NotepadApp: React.FC<NotepadAppProps> = ({ fileId }) => {
  const [, setTick] = useState(0);
  const [hugConfirmed, setHugConfirmed] = useState(false);

  useEffect(() => {
    const u1 = fileSystem.subscribe(() => setTick((t) => t + 1));
    const u2 = gameState.subscribe(() => setTick((t) => t + 1));
    return () => {
      u1();
      u2();
    };
  }, []);

  const node = fileId ? fileSystem.getNodeById(fileId) : undefined;
  const gs = gameState.getState();
  const tn = gameState.t().notepad;
  const isSabotaged = Boolean(
    node && node.originalContent && node.content !== node.originalContent
  );

  const handleRestore = () => {
    if (!node) return;
    audioSynth.playClick();
    fileSystem.restoreNotepadFile(node.id);
    if (!gameState.isFrozen() && gs.pipoInstalled) {
      pipoAI.say(tn.restorePipoSay, 'angry', 3600);
    }
  };

  const handleAcceptPipo = () => {
    if (!gs.pipoInstalled) {
      gameState.installPipo();
      pipoAI.activate();
    }
    setHugConfirmed(true);
    pipoAI.say(tn.hugPipoSay, 'love', 5000);
    window.setTimeout(() => {
      gameState.triggerSecretEnding();
    }, 1400);
  };

  return (
    <div className="notepad-app">
      <div className="notepad-menubar">
        <span>{tn.menuFile}</span>
        <span>{tn.menuEdit}</span>
        <span>{tn.menuSearch}</span>
        {isSabotaged && (
          <button className="win98-btn mini-btn" onClick={handleRestore}>
            {tn.restoreBtn}
          </button>
        )}
      </div>

      <textarea
        className="notepad-textarea"
        value={node?.content ?? tn.defaultText}
        onChange={(e) => {
          if (node) fileSystem.updateFileContent(node.id, e.target.value);
        }}
        spellCheck={false}
      />

      {node?.id === 'file_abrazo' && (
        <div className="secret-hug-bar">
          <span>{tn.hugWaiting}</span>
          <button
            className="win98-btn heart-btn"
            disabled={hugConfirmed}
            onClick={handleAcceptPipo}
          >
            {hugConfirmed ? tn.hugAccepted : tn.hugBtn}
          </button>
        </div>
      )}
    </div>
  );
};
