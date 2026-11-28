import React, { useState } from 'react';
import { RetroIcon } from '../../components/RetroIcons';
import { audioSynth } from '../../game/AudioSynth';
import { gameState } from '../../game/GameState';
import { pipoAI } from '../../game/PipoAI';
import { PopupPayload } from '../types';
import { windowManager } from '../WindowManager';

interface PipoPopupAppProps {
  windowId: string;
  popup: PopupPayload;
}

export const PipoPopupApp: React.FC<PipoPopupAppProps> = ({ windowId, popup }) => {
  const [dodgePos, setDodgePos] = useState({ x: 0, y: 0 });
  const [secondaryLabel, setSecondaryLabel] = useState(
    popup.secondaryLabel ?? gameState.t().windows.close
  );

  const isFrozen = gameState.isFrozen();
  const tp = gameState.t().pipo;

  const handlePrimary = () => {
    audioSynth.playPopup();
    windowManager.closeWindow(windowId);
    if (!isFrozen) {
      pipoAI.say(tp.popupYesSay, 'happy', 3200);
    }
  };

  const handleSecondary = () => {
    audioSynth.playClick();
    windowManager.closeWindow(windowId);
    if (popup.duplicateOnClose && !isFrozen && Math.random() < 0.45) {
      windowManager.spawnPopup({
        variant: 'dont_leave',
        headline: tp.popupDupHeadline,
        message: tp.popupDupMsg,
        primaryLabel: tp.popupDupPrimary,
        secondaryLabel: tp.popupDupSecondary,
      });
      audioSynth.playPopup();
    }
  };

  const handleDodge = () => {
    if (!popup.dodgeSecondary || isFrozen) return;
    if (Math.random() < 0.65) {
      setDodgePos({
        x: (Math.random() > 0.5 ? 1 : -1) * (24 + Math.floor(Math.random() * 44)),
        y: (Math.random() > 0.5 ? -1 : 1) * (10 + Math.floor(Math.random() * 18)),
      });
      if (Math.random() < 0.35) {
        setSecondaryLabel(tp.popupDodgeSwap);
      }
    }
  };

  return (
    <div className="popup-app">
      <div className="popup-content">
        <RetroIcon kind={popup.variant === 'love_check' ? 'pipo' : 'warning'} size={38} />
        <p>{popup.message}</p>
      </div>
      <div className="popup-actions">
        <button className="win98-btn" onClick={handlePrimary}>
          {popup.primaryLabel}
        </button>
        {popup.secondaryLabel && (
          <button
            className="win98-btn"
            onMouseEnter={handleDodge}
            onClick={handleSecondary}
            style={{
              transform: isFrozen ? 'none' : `translate(${dodgePos.x}px, ${dodgePos.y}px)`,
              transition: 'transform 0.08s ease-out',
            }}
          >
            {secondaryLabel}
          </button>
        )}
      </div>
    </div>
  );
};
