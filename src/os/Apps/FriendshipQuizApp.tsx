import React, { useEffect, useState } from 'react';
import { RetroIcon } from '../../components/RetroIcons';
import { audioSynth } from '../../game/AudioSynth';
import { gameState } from '../../game/GameState';
import { pipoAI } from '../../game/PipoAI';
import { windowManager } from '../WindowManager';

interface FriendshipQuizAppProps {
  windowId: string;
}

export const FriendshipQuizApp: React.FC<FriendshipQuizAppProps> = ({ windowId }) => {
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const [color, setColor] = useState<string>('azul');
  const [snack, setSnack] = useState<string>('');
  const [, setTick] = useState(0);

  useEffect(() => {
    return gameState.subscribe(() => setTick((t) => t + 1));
  }, []);

  const tq = gameState.t3().quiz;

  const chooseColor = (c: string) => {
    audioSynth.playClick();
    setColor(c);
    setStep(1);
  };

  const chooseSnack = (s: string) => {
    audioSynth.playClick();
    setSnack(s);
    setStep(2);
  };

  const finish = (promise: boolean) => {
    audioSynth.playPopup();
    gameState.completeFriendshipQuiz(color, promise);
    pipoAI.onQuizCompleted(color, promise);
    windowManager.closeWindow(windowId);
  };

  return (
    <div className="quiz-app">
      <div className="quiz-header">
        <RetroIcon kind="pipo" size={38} />
        <div>
          <strong>{tq.headerTitle}</strong>
          <div className="quiz-step-pill">{tq.stepLabel(step + 1, 3)}</div>
        </div>
      </div>

      {step === 0 && (
        <div className="quiz-stage">
          <p className="quiz-question">{tq.q1}</p>
          <div className="quiz-options-grid">
            {tq.colors.map((c) => (
              <button
                key={c.id}
                className="win98-btn quiz-opt-btn"
                onClick={() => chooseColor(c.id)}
              >
                <span className="color-swatch" style={{ background: c.hex }} />
                <span>{c.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="quiz-stage">
          <p className="quiz-question">{tq.q2}</p>
          <div className="quiz-options-grid">
            {tq.snacks.map((s) => (
              <button
                key={s}
                className="win98-btn quiz-opt-btn"
                onClick={() => chooseSnack(s)}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="quiz-stage">
          <p className="quiz-question">{tq.q3(snack)}</p>
          <div className="quiz-promise-stack">
            <button
              className="win98-btn heart-btn"
              onClick={() => finish(true)}
            >
              {tq.promiseYes}
            </button>
            <button
              className="win98-btn"
              onClick={() => finish(false)}
            >
              {tq.promiseNo}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
