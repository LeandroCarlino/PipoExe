import React, { useEffect, useRef, useState } from 'react';
import { audioSynth } from '../../game/AudioSynth';
import { gameState } from '../../game/GameState';
import { pipoAI } from '../../game/PipoAI';
import { fileSystem } from '../FileSystem';

interface LogLine {
  id: number;
  text: string;
  tone?: 'normal' | 'ok' | 'err' | 'warn' | 'pipo';
}

export const CmdApp: React.FC = () => {
  const [cwd, setCwd] = useState('C:\\Sistema');
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [awaitingFormatConfirm, setAwaitingFormatConfirm] = useState(false);
  const [lines, setLines] = useState<LogLine[]>(() => {
    const tc = gameState.t().cmd;
    return [
      { id: 1, text: tc.welcome1 },
      { id: 2, text: tc.welcome2 },
      { id: 3, text: tc.welcome3, tone: 'warn' },
    ];
  });

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextId = useRef(10);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  const pushLines = (entries: Omit<LogLine, 'id'>[]) => {
    setLines((prev) => [
      ...prev.slice(-80),
      ...entries.map((e) => ({ ...e, id: nextId.current++ })),
    ]);
  };

  const runFormatSequence = () => {
    const tc = gameState.t().cmd;
    tc.formatSteps.forEach((step, idx) => {
      window.setTimeout(() => {
        audioSynth.playFormatTick();
        pushLines([{ text: step, tone: idx === tc.formatSteps.length - 1 ? 'err' : 'warn' }]);
        if (idx === tc.formatSteps.length - 1) {
          window.setTimeout(() => gameState.triggerFormatEnding(), 650);
        }
      }, idx * 480);
    });
  };

  const executeCommand = (raw: string) => {
    const cmdLine = raw.trim();
    if (!cmdLine) return;

    audioSynth.playMechanicalKey();
    setHistory((prev) => [cmdLine, ...prev.slice(0, 24)]);
    setHistoryIdx(-1);

    pushLines([{ text: `${cwd}> ${cmdLine}` }]);

    const tc = gameState.t().cmd;
    const gs = gameState.getState();
    const isFrozen = gameState.isFrozen();
    const lower = cmdLine.toLowerCase();

    if (awaitingFormatConfirm) {
      setAwaitingFormatConfirm(false);
      if (lower === 's' || lower === 'y' || lower === 'si' || lower === 'yes') {
        runFormatSequence();
        return;
      }
      pushLines([{ text: tc.formatCancelled, tone: 'warn' }]);
      return;
    }

    const parts = cmdLine.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const arg = parts.slice(1).join(' ');

    if (cmd === 'cls' || cmd === 'clear') {
      setLines([]);
      return;
    }

    if (cmd === 'help' || cmd === 'ayuda' || cmd === 'ajuda') {
      pushLines(
        tc.helpLines.map((text, idx) => ({
          text,
          tone: idx === 0 ? 'warn' : 'normal',
        }))
      );
      return;
    }

    if (cmd === 'status') {
      const { corazon, memoria, voz } = gs.coreDeleted;
      const stLabel = gs.pipoInstalled
        ? isFrozen
          ? tc.statusFrozen
          : tc.statusActive
        : tc.statusNotInstalled;
      pushLines([
        { text: tc.statusHeader(stLabel), tone: isFrozen ? 'ok' : 'warn' },
        { text: tc.statusControl(Math.round(gs.controlPercent)) },
        {
          text: `  [1] corazon.dll  (C:\\Mis Documentos\\Respaldo): ${corazon ? tc.statusDeleted : tc.statusAlive}`,
          tone: corazon ? 'ok' : 'err',
        },
        {
          text: `  [2] memoria.sys  (C:\\Sistema): ${memoria ? tc.statusDeleted : tc.statusAlive}`,
          tone: memoria ? 'ok' : 'err',
        },
        {
          text: `  [3] voz.dat      (C:\\Sistema): ${voz ? tc.statusDeleted : tc.statusLockedInUse}`,
          tone: voz ? 'ok' : 'err',
        },
        { text: tc.statusSysUnlocked(fileSystem.isSystemUnlocked()) },
        { text: tc.statusDefrag(gs.defragCompleted), tone: gs.defragCompleted ? 'ok' : 'warn' },
      ]);
      return;
    }

    if (cmd === 'dir' || cmd === 'ls') {
      if (cwd === 'C:\\Sistema' && !fileSystem.isSystemUnlocked()) {
        audioSynth.playError();
        pushLines([
          { text: tc.dirDenied, tone: 'err' },
          { text: tc.dirDeniedHint, tone: 'warn' },
        ]);
        return;
      }
      const items = fileSystem.getFolderContents(cwd);
      pushLines([
        { text: tc.dirHeader(cwd) },
        ...items.map((n) => ({
          text: `  ${n.type === 'folder' ? '<DIR>  ' : `${String(n.sizeKB).padStart(4)}KB `} ${n.name}${n.inUseByPipo ? tc.dirBlockedTag : ''}`,
          tone: (n.type === 'core' ? 'warn' : 'normal') as LogLine['tone'],
        })),
      ]);
      return;
    }

    if (cmd === 'cd') {
      const target = arg.toLowerCase();
      if (!target || target === '\\' || target === 'c:\\') {
        setCwd('C:\\');
      } else if (target === 'a:' || target === 'a:\\') {
        setCwd('A:\\');
      } else if (target === '..') {
        const segs = cwd.split('\\');
        setCwd(segs.length <= 2 ? 'C:\\' : segs.slice(0, -1).join('\\'));
      } else if (target.includes('foto') || target.includes('photo')) {
        setCwd('C:\\Mis Documentos\\Fotos');
      } else if (target.includes('respaldo') || target.includes('backup')) {
        setCwd('C:\\Mis Documentos\\Respaldo');
      } else if (target.includes('doc')) {
        setCwd('C:\\Mis Documentos');
      } else if (target.includes('sis') || target.includes('sys')) {
        setCwd('C:\\Sistema');
      } else if (target.includes('esc') || target.includes('desk')) {
        setCwd('C:\\Escritorio');
      } else {
        pushLines([{ text: tc.cdNotFound(arg), tone: 'err' }]);
      }
      return;
    }

    if (cmd === 'unlock') {
      if (!arg) {
        pushLines([{ text: tc.unlockUsage, tone: 'warn' }]);
        return;
      }
      if (fileSystem.unlockSystemFolder(arg)) {
        audioSynth.playPopup();
        pushLines([
          { text: tc.unlockOk, tone: 'ok' },
          { text: tc.unlockOk2, tone: 'ok' },
        ]);
        pipoAI.onFolderOpened('C:\\Sistema');
      } else {
        audioSynth.playError();
        pushLines([{ text: tc.unlockBad, tone: 'err' }]);
      }
      return;
    }

    if (cmd === 'kill') {
      if (!arg.toLowerCase().includes('pipo')) {
        pushLines([{ text: tc.killUsage, tone: 'warn' }]);
        return;
      }
      if (!gs.pipoInstalled) {
        pushLines([{ text: tc.killNotRunning, tone: 'warn' }]);
        return;
      }
      gameState.escalateToSuspicious();
      if (isFrozen) {
        pushLines([
          { text: tc.killFrozen1, tone: 'ok' },
          { text: tc.killFrozen2, tone: 'warn' },
          { text: tc.killFrozen3, tone: 'ok' },
        ]);
      } else {
        audioSynth.playError();
        gameState.triggerScreenShake('light');
        pushLines([
          { text: tc.killRejected1, tone: 'err' },
          { text: tc.killRejected2, tone: 'pipo' },
          { text: tc.killRejected3, tone: 'warn' },
        ]);
        pipoAI.say(tc.killPipoSay, 'angry', 5200);
      }
      return;
    }

    if (cmd === 'del' || cmd === 'rm' || cmd === 'delete') {
      const targetName = arg.trim().toLowerCase();
      if (!targetName) {
        pushLines([{ text: tc.delUsage, tone: 'warn' }]);
        return;
      }

      const all = fileSystem.getAllNodes().filter((n) => !n.deleted);
      const match =
        all.find(
          (n) =>
            n.parentPath.toLowerCase() === cwd.toLowerCase() &&
            n.name.toLowerCase() === targetName
        ) ?? all.find((n) => n.name.toLowerCase() === targetName);

      if (!match) {
        audioSynth.playError();
        pushLines([{ text: tc.delNotFound(arg), tone: 'err' }]);
        return;
      }

      const res = fileSystem.deleteNode(match.id, { viaCmd: true, isFrozen });
      if (!res.ok) {
        audioSynth.playError();
        pushLines([{ text: res.reason ?? tc.delNotFound(arg), tone: 'err' }]);
        if (match.coreKey === 'voz' && !isFrozen) {
          pipoAI.say(tc.delVozPipoSay, 'glitch', 4600);
        }
        return;
      }

      if (res.coreKey) {
        const count = gameState.onCoreFileDeleted(res.coreKey);
        pipoAI.onCoreDeleted(res.coreKey, count);
        pushLines([{ text: tc.delCoreOk(match.name, count), tone: 'ok' }]);
      } else if (res.wasClone) {
        gameState.onCloneTrashed();
        pipoAI.onCloneTrashed();
        pushLines([{ text: tc.delCloneOk(match.name), tone: 'ok' }]);
      } else {
        audioSynth.playTrashCrush();
        pushLines([{ text: tc.delFileOk(match.name), tone: 'ok' }]);
      }
      return;
    }

    // Floppy transfer ending
    if (lower === 'transfer pipo a:' || lower === 'transfer pipo a') {
      if (!gs.pipoInstalled) {
        audioSynth.playError();
        pushLines([{ text: tc.transferNeedInstall, tone: 'warn' }]);
        return;
      }
      audioSynth.playDefragBeep();
      pushLines([{ text: tc.transferStarting, tone: 'warn' }]);
      window.setTimeout(() => {
        pushLines([{ text: tc.transferDone, tone: 'ok' }]);
        window.setTimeout(() => gameState.triggerFloppyEnding(), 900);
      }, 900);
      return;
    }

    // Format C: extreme ending
    if (lower === 'format c:' || lower === 'format c') {
      audioSynth.playError();
      setAwaitingFormatConfirm(true);
      pushLines([{ text: tc.formatConfirmAsk, tone: 'err' }]);
      return;
    }
    if (lower === 'format c: /y' || lower === 'format c /y') {
      runFormatSequence();
      return;
    }

    // LAB-98 Repair True Ending
    if (lower === 'patch pipo' || lower === 'patch') {
      if (!gs.pipoInstalled) {
        audioSynth.playError();
        pushLines([{ text: tc.patchNeedInstall, tone: 'warn' }]);
        return;
      }
      if (!gs.defragCompleted) {
        audioSynth.playError();
        pushLines([{ text: tc.patchNeedDefrag, tone: 'err' }]);
        return;
      }
      audioSynth.playAchievement();
      pushLines([{ text: tc.patchStarting, tone: 'warn' }]);
      window.setTimeout(() => {
        pushLines([{ text: tc.patchDone, tone: 'ok' }]);
        window.setTimeout(() => gameState.triggerRepairEnding(), 900);
      }, 850);
      return;
    }

    // Secret hug ending
    if (
      cmd === 'abrazo' ||
      cmd === 'abraco' ||
      cmd === 'abraço' ||
      cmd === 'hug' ||
      cmd === 'perdon' ||
      cmd === 'sorry' ||
      cmd === 'desculpa' ||
      cmd === 'amigo' ||
      cmd === 'friend'
    ) {
      if (!gs.pipoInstalled) {
        gameState.installPipo();
        pipoAI.activate();
      }
      pushLines([
        { text: tc.hugLine1, tone: 'pipo' },
        { text: tc.hugLine2, tone: 'ok' },
      ]);
      pipoAI.say(tc.hugPipoSay, 'love', 4500);
      window.setTimeout(() => {
        gameState.triggerSecretEnding();
      }, 1500);
      return;
    }

    // Fun Gags & Easter Eggs
    if (cmd === 'matrix') {
      audioSynth.playCoolSynth();
      pushLines([
        { text: '01010000 01001001 01010000 01001111 00101110 01000101 01011000 01000101', tone: 'ok' },
        { text: 'Wake up, Martin... Windows 98 has you.', tone: 'ok' },
        { text: 'Follow the green CRT pet.', tone: 'ok' },
      ]);
      return;
    }
    if (cmd === 'coffee' || cmd === 'cafe') {
      audioSynth.playPopup();
      pushLines([{ text: tc.gagCoffee, tone: 'warn' }]);
      return;
    }
    if (cmd === 'whoami') {
      pushLines([{ text: tc.gagWhoami(gs.activePassword), tone: 'ok' }]);
      return;
    }
    if (cmd === 'sudo') {
      audioSynth.playError();
      pushLines([{ text: tc.gagSudo, tone: 'warn' }]);
      return;
    }
    if (lower === 'pipo dance' || lower === 'dance' || lower === 'bailar') {
      if (!gs.pipoInstalled) {
        gameState.installPipo();
        pipoAI.activate();
      }
      gameState.triggerPipoDance(4500);
      pushLines([{ text: tc.gagDance, tone: 'pipo' }]);
      return;
    }
    if (cmd === 'flip') {
      gameState.triggerScreenFlip(3200);
      pushLines([{ text: tc.gagFlip, tone: 'warn' }]);
      return;
    }

    audioSynth.playError();
    pushLines([{ text: tc.unknownCmd(cmd), tone: 'err' }]);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      executeCommand(input);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length > 0) {
        const nextIdx = Math.min(history.length - 1, historyIdx + 1);
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx > 0) {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      } else {
        setHistoryIdx(-1);
        setInput('');
      }
    }
  };

  return (
    <div className="cmd-app" onClick={() => inputRef.current?.focus()}>
      <div className="cmd-output">
        {lines.map((line) => (
          <div key={line.id} className={`cmd-line tone-${line.tone ?? 'normal'}`}>
            {line.text}
          </div>
        ))}
        <div className="cmd-prompt-row">
          <span className="cmd-cwd">{cwd}&gt;</span>
          <input
            ref={inputRef}
            className="cmd-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
            spellCheck={false}
          />
        </div>
        <div ref={bottomRef} />
      </div>
    </div>
  );
};
