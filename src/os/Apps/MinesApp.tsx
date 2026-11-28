import React, { useEffect, useState } from 'react';
import { audioSynth } from '../../game/AudioSynth';
import { gameState } from '../../game/GameState';
import { pipoAI } from '../../game/PipoAI';

interface Cell {
  mine: boolean;
  revealed: boolean;
  flagged: boolean;
  adj: number;
}

const SIZE = 6;
const MINES = 5;

function createBoard(): Cell[][] {
  const board: Cell[][] = Array.from({ length: SIZE }, () =>
    Array.from({ length: SIZE }, () => ({
      mine: false,
      revealed: false,
      flagged: false,
      adj: 0,
    }))
  );

  let placed = 0;
  while (placed < MINES) {
    const r = Math.floor(Math.random() * SIZE);
    const c = Math.floor(Math.random() * SIZE);
    if (!board[r][c].mine) {
      board[r][c].mine = true;
      placed += 1;
    }
  }

  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      if (board[r][c].mine) continue;
      let count = 0;
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          const nr = r + dr;
          const nc = c + dc;
          if (nr >= 0 && nr < SIZE && nc >= 0 && nc < SIZE && board[nr][nc].mine) {
            count += 1;
          }
        }
      }
      board[r][c].adj = count;
    }
  }
  return board;
}

export const MinesApp: React.FC = () => {
  const [board, setBoard] = useState<Cell[][]>(() => createBoard());
  const [status, setStatus] = useState<'playing' | 'won' | 'lost'>('playing');
  const [, setTick] = useState(0);

  useEffect(() => {
    return gameState.subscribe(() => setTick((t) => t + 1));
  }, []);

  const tm = gameState.t().mines;
  const flagsUsed = board.flat().filter((c) => c.flagged).length;

  const reset = () => {
    audioSynth.playClick();
    setBoard(createBoard());
    setStatus('playing');
  };

  const reveal = (r: number, c: number) => {
    if (status !== 'playing') return;
    const cell = board[r][c];
    if (cell.revealed || cell.flagged) return;

    const next = board.map((row) => row.map((item) => ({ ...item })));
    if (next[r][c].mine) {
      audioSynth.playError();
      for (let rr = 0; rr < SIZE; rr++) {
        for (let cc = 0; cc < SIZE; cc++) {
          if (next[rr][cc].mine) next[rr][cc].revealed = true;
        }
      }
      setBoard(next);
      setStatus('lost');
      return;
    }

    audioSynth.playClick();
    const queue: [number, number][] = [[r, c]];
    while (queue.length > 0) {
      const [cr, cc] = queue.shift()!;
      if (next[cr][cc].revealed || next[cr][cc].flagged) continue;
      next[cr][cc].revealed = true;
      if (next[cr][cc].adj === 0) {
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            const nr = cr + dr;
            const nc = cc + dc;
            if (nr >= 0 && nr < SIZE && nc >= 0 && nc < SIZE && !next[nr][nc].revealed) {
              queue.push([nr, nc]);
            }
          }
        }
      }
    }

    const safeRemaining = next.flat().filter((x) => !x.mine && !x.revealed).length;
    setBoard(next);
    if (safeRemaining === 0) {
      setStatus('won');
      gameState.onMinesweeperWon();
      if (gameState.getState().pipoInstalled) {
        pipoAI.say(tm.pipoWinSay, 'angry', 4400);
      }
    }
  };

  const toggleFlag = (e: React.MouseEvent, r: number, c: number) => {
    e.preventDefault();
    if (status !== 'playing') return;
    const cell = board[r][c];
    if (cell.revealed) return;

    audioSynth.playClick();
    const next = board.map((row) => row.map((item) => ({ ...item })));
    next[r][c].flagged = !next[r][c].flagged;

    // Pipo occasionally sabotages a flag in Phase 3+ if unfrozen
    const gs = gameState.getState();
    if (
      next[r][c].flagged &&
      gs.pipoInstalled &&
      !gameState.isFrozen() &&
      (gs.phase === 'phase3_panic' || gs.phase === 'phase4_boss') &&
      Math.random() < 0.25
    ) {
      next[r][c].flagged = false;
      pipoAI.say(tm.pipoStealFlagSay, 'angry', 3200);
    }

    setBoard(next);
  };

  return (
    <div className="mines-app">
      <div className="mines-hud">
        <div className="mines-counter">
          {tm.minesLeft}: {String(MINES - flagsUsed).padStart(2, '0')}
        </div>
        <button className="win98-btn mines-smiley" onClick={reset} title={tm.resetBtn}>
          {status === 'won' ? '😎' : status === 'lost' ? '😵' : '🙂'}
        </button>
        <button className="win98-btn" onClick={reset}>
          {tm.resetBtn}
        </button>
      </div>

      <div className="mines-grid">
        {board.map((row, r) =>
          row.map((cell, c) => (
            <button
              key={`${r}-${c}`}
              className={`mine-cell ${cell.revealed ? 'revealed' : 'hidden'} ${
                cell.revealed && cell.mine ? 'mine-boom' : ''
              }`}
              onClick={() => reveal(r, c)}
              onContextMenu={(e) => toggleFlag(e, r, c)}
            >
              {cell.revealed
                ? cell.mine
                  ? '💣'
                  : cell.adj > 0
                  ? cell.adj
                  : ''
                : cell.flagged
                ? '🚩'
                : ''}
            </button>
          ))
        )}
      </div>

      <div
        className={`mines-footer ${
          status === 'won' ? 'tone-win' : status === 'lost' ? 'tone-lose' : ''
        }`}
      >
        {status === 'won'
          ? tm.winBanner
          : status === 'lost'
          ? tm.loseBanner
          : tm.hintText}
      </div>
    </div>
  );
};
