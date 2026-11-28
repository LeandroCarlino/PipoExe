import React, { useEffect, useState } from 'react';
import { audioSynth } from '../game/AudioSynth';
import { gameState } from '../game/GameState';
import { Locale } from '../os/types';
import { RetroIcon } from './RetroIcons';

interface BootScreenProps {
  onComplete: () => void;
}

const BOOT_LOCALES: { id: Locale; label: string }[] = [
  { id: 'es', label: '🇪🇸 Español' },
  { id: 'en', label: '🇺🇸 English' },
  { id: 'pt-BR', label: '🇧🇷 Português (BR)' },
];

export const BootScreen: React.FC<BootScreenProps> = ({ onComplete }) => {
  const [stage, setStage] = useState<'power' | 'bios' | 'splash'>('power');
  const [progress, setProgress] = useState(0);
  const [, setTick] = useState(0);

  useEffect(() => {
    return gameState.subscribe(() => setTick((t) => t + 1));
  }, []);

  const startBoot = () => {
    if (stage !== 'power') {
      onComplete();
      return;
    }
    audioSynth.playCrtPowerOn();
    audioSynth.playBiosBeep();
    setStage('bios');
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (stage === 'power') {
        startBoot();
      } else if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        onComplete();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [stage]);

  useEffect(() => {
    if (stage !== 'bios') return;
    const t = window.setTimeout(() => {
      setStage('splash');
    }, 1250);
    return () => window.clearTimeout(t);
  }, [stage]);

  useEffect(() => {
    if (stage !== 'splash') return;
    let p = 0;
    const iv = window.setInterval(() => {
      p += 14;
      if (p >= 100) {
        setProgress(100);
        window.clearInterval(iv);
        audioSynth.playStartup();
        window.setTimeout(onComplete, 260);
      } else {
        setProgress(p);
      }
    }, 150);
    return () => window.clearInterval(iv);
  }, [stage, onComplete]);

  const gs = gameState.getState();
  const tb = gameState.t().boot;

  return (
    <div
      className="boot-screen"
      onClick={() => {
        if (stage !== 'power') onComplete();
      }}
    >
      {stage === 'power' && (
        <div className="boot-power-card" onClick={(e) => e.stopPropagation()}>
          <RetroIcon kind="pc" size={56} />
          <h1>{tb.title}</h1>
          <p className="boot-sub">{tb.subtitle}</p>

          <div className="boot-locale-bar">
            {BOOT_LOCALES.map((loc) => (
              <button
                key={loc.id}
                className={`win98-btn boot-locale-btn ${
                  gs.saveData.locale === loc.id ? 'locale-active' : ''
                }`}
                onClick={() => {
                  audioSynth.playClick();
                  gameState.updateSettings({ locale: loc.id });
                }}
              >
                {loc.label}
              </button>
            ))}
          </div>

          <button className="win98-btn boot-start-btn" onClick={startBoot}>
            {tb.powerBtn}
          </button>
          <small>{tb.powerHint}</small>
        </div>
      )}

      {stage === 'bios' && (
        <div className="boot-bios">
          <div className="bios-header">
            <span>AWARD MODULAR BIOS v4.51PG — 1998</span>
            <span>ENERGY STAR ALLY</span>
          </div>
          <p>PENTIUM II-MMX CPU at 350MHz</p>
          <p>Memory Test : 65536K OK</p>
          <br />
          <p>Detecting IDE Primary Master ... MAXTOR 4.3GB (WIN98_1998)</p>
          <p>Detecting IDE Primary Slave  ... PIPO_VIRTUAL_PET_98.ROM [FOUND]</p>
          <p className="bios-warn">{tb.biosWarning}</p>
          <br />
          <p className="bios-blink">{tb.biosStart}</p>
        </div>
      )}

      {stage === 'splash' && (
        <div className="boot-splash">
          <div className="splash-logo">
            <RetroIcon kind="pipo" size={64} />
            <div className="splash-titles">
              <span className="splash-small">Microsoft(R)</span>
              <h2>
                Windows <strong>98</strong>
              </h2>
              <span className="splash-edition">{tb.splashEdition}</span>
            </div>
          </div>
          <div className="splash-bar-wrap">
            <div className="splash-bar-fill" style={{ width: `${progress}%` }} />
          </div>
          <small className="splash-skip">{tb.splashSkip}</small>
        </div>
      )}
    </div>
  );
};
