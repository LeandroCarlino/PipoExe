import React, { useEffect, useState } from 'react';
import { BootScreen } from './components/BootScreen';
import { Desktop } from './components/Desktop';
import { EndingOverlay } from './components/EndingOverlay';
import { gameState } from './game/GameState';
import { pipoAI } from './game/PipoAI';
import { syncBrowserTab } from './game/TabCorruptor';

export const App: React.FC = () => {
  const [booted, setBooted] = useState(false);
  const [, setTick] = useState(0);

  useEffect(() => {
    const unsub = gameState.subscribe(() => setTick((t) => t + 1));

    // Main game-state heartbeat (control progression, timers, ambience)
    let lastGameTick = performance.now();
    const gameTimer = window.setInterval(() => {
      const now = performance.now();
      const dt = Math.min(0.5, (now - lastGameTick) / 1000);
      lastGameTick = now;
      const { justUnfroze, autoEscalated } = gameState.tick(dt);
      if (justUnfroze) pipoAI.onUnfrozen();
      if (autoEscalated) pipoAI.onAutoEscalated();

      const snap = gameState.getState();
      syncBrowserTab(
        snap.phase,
        pipoAI.getState().mood,
        gameState.isFrozen(),
        snap.ending,
        snap.saveData.reduceGlitch,
        snap.saveData.locale
      );
    }, 200);

    // Smooth AI animation & typewriter loop (~30fps)
    const aiTimer = window.setInterval(() => {
      pipoAI.tick(Date.now());
    }, 33);

    // Prevent browser context menu globally for immersive OS feel + Konami Code listener
    const blockContext = (e: MouseEvent) => e.preventDefault();
    const konamiSeq = [
      'arrowup',
      'arrowup',
      'arrowdown',
      'arrowdown',
      'arrowleft',
      'arrowright',
      'arrowleft',
      'arrowright',
      'b',
      'a',
    ];
    let konamiIdx = 0;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !gameState.getState().ending) {
        gameState.togglePause();
        return;
      }
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      const key = e.key.toLowerCase();
      if (key === konamiSeq[konamiIdx]) {
        konamiIdx += 1;
        if (konamiIdx === konamiSeq.length) {
          konamiIdx = 0;
          pipoAI.onKonamiCode();
        }
      } else {
        konamiIdx = key === konamiSeq[0] ? 1 : 0;
      }
    };

    window.addEventListener('contextmenu', blockContext);
    window.addEventListener('keydown', onKeyDown);

    return () => {
      unsub();
      window.clearInterval(gameTimer);
      window.clearInterval(aiTimer);
      window.removeEventListener('contextmenu', blockContext);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const gs = gameState.getState();

  return (
    <>
      {!booted && <BootScreen onComplete={() => setBooted(true)} />}
      <Desktop />
      {gs.ending && (
        <EndingOverlay
          ending={gs.ending}
          unlockedCount={gs.saveData.unlockedEndings.length}
          elapsedSeconds={gs.elapsedSeconds}
        />
      )}
    </>
  );
};

export default App;
