import React, { useEffect, useState } from 'react';
import { audioSynth } from '../game/AudioSynth';
import { gameState } from '../game/GameState';
import { pipoAI } from '../game/PipoAI';
import { AchievementId, EndingId, Locale } from '../os/types';

const LOCALES: { id: Locale; flag: string; label: string }[] = [
  { id: 'es', flag: '🇪🇸', label: 'Español' },
  { id: 'en', flag: '🇺🇸', label: 'English' },
  { id: 'pt-BR', flag: '🇧🇷', label: 'Português (BR)' },
];

const ALL_ENDINGS: EndingId[] = ['good', 'bad', 'secret', 'floppy', 'format', 'repair'];
const ALL_ACHIEVEMENTS: AchievementId[] = [
  'first_win',
  'all_endings',
  'no_freeze',
  'read_lore',
  'mines_winner',
  'konami_cool',
  'y2k_bug',
  'nightmare_survivor',
  'quiz_friend',
  'tape_decoder',
];

function formatBestTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = (sec % 60).toFixed(1).padStart(4, '0');
  return `${m}m ${s}s`;
}

export const PauseMenu: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'options' | 'endings' | 'achievements' | 'help'>(
    'options'
  );
  const [confirmRestart, setConfirmRestart] = useState(false);
  const [, setTick] = useState(0);

  useEffect(() => {
    return gameState.subscribe(() => setTick((t) => t + 1));
  }, []);

  const gs = gameState.getState();
  if (!gs.pauseModalOpen || gs.ending) return null;

  const t = gameState.t().pause;
  const t3 = gameState.t3().pauseExtras;

  const handleClose = () => {
    audioSynth.playClick();
    setConfirmRestart(false);
    gameState.setPauseModalOpen(false);
  };

  const handleRestart = () => {
    audioSynth.playClick();
    setConfirmRestart(false);
    gameState.resetGame();
    pipoAI.reset();
  };

  const handleLocale = (loc: Locale) => {
    audioSynth.playClick();
    gameState.updateSettings({ locale: loc });
  };

  const handleTestSound = () => {
    audioSynth.playPopup();
    window.setTimeout(() => audioSynth.playVoiceBlip('happy'), 120);
  };

  return (
    <div className="pause-backdrop" onClick={handleClose}>
      <div className="win98-window pause-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="win98-titlebar title-active">
          <div className="win98-title-left">
            <span className="win98-title-text">{t.title}</span>
          </div>
          <div className="win98-title-controls">
            <button className="win98-ctrl-btn" onClick={handleClose} title={t.resumeBtn}>
              ✕
            </button>
          </div>
        </div>

        <div className="pause-dialog-body">
          <div className="pause-top-banner">{t.pausedBadge}</div>

          <div className="win98-tabs">
            <button
              className={`win98-tab ${activeTab === 'options' ? 'active' : ''}`}
              onClick={() => {
                audioSynth.playClick();
                setActiveTab('options');
              }}
            >
              ⚙ {t.tabOptions}
            </button>
            <button
              className={`win98-tab ${activeTab === 'endings' ? 'active' : ''}`}
              onClick={() => {
                audioSynth.playClick();
                setActiveTab('endings');
              }}
            >
              ★ {t.tabEndings} ({gs.saveData.unlockedEndings.length}/6)
            </button>
            <button
              className={`win98-tab ${activeTab === 'achievements' ? 'active' : ''}`}
              onClick={() => {
                audioSynth.playClick();
                setActiveTab('achievements');
              }}
            >
              🏆 {t.tabAchievements} ({gs.saveData.achievements.length}/10)
            </button>
            <button
              className={`win98-tab ${activeTab === 'help' ? 'active' : ''}`}
              onClick={() => {
                audioSynth.playClick();
                setActiveTab('help');
              }}
            >
              ? {t.tabHelp}
            </button>
          </div>

          <div className="win98-tab-panel">
            {activeTab === 'options' && (
              <div className="pause-options-stack">
                <div className="pause-group">
                  <div className="pause-group-title">{t.languageLabel}</div>
                  <div className="locale-grid">
                    {LOCALES.map((loc) => (
                      <button
                        key={loc.id}
                        className={`win98-btn locale-btn ${
                          gs.saveData.locale === loc.id ? 'locale-active' : ''
                        }`}
                        onClick={() => handleLocale(loc.id)}
                      >
                        <span>{loc.flag}</span>
                        <span>{loc.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pause-group">
                  <div className="pause-slider-row">
                    <label>
                      {t.sfxVolume}: <strong>{Math.round(gs.saveData.sfxVolume * 100)}%</strong>
                    </label>
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.05}
                      value={gs.saveData.sfxVolume}
                      onChange={(e) =>
                        gameState.updateSettings({ sfxVolume: parseFloat(e.target.value) })
                      }
                    />
                  </div>
                  <div className="pause-slider-row">
                    <label>
                      {t.voiceVolume}: <strong>{Math.round(gs.saveData.voiceVolume * 100)}%</strong>
                    </label>
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.05}
                      value={gs.saveData.voiceVolume}
                      onChange={(e) =>
                        gameState.updateSettings({ voiceVolume: parseFloat(e.target.value) })
                      }
                    />
                  </div>
                  <div className="pause-audio-test">
                    <button className="win98-btn" onClick={handleTestSound}>
                      {t.testAudio}
                    </button>
                  </div>
                </div>

                <div className="pause-group">
                  <div className="pause-group-title">{t.modesTitle}</div>
                  <label className="pause-check-row">
                    <input
                      type="checkbox"
                      checked={gs.saveData.nightmareMode}
                      onChange={(e) =>
                        gameState.updateSettings({ nightmareMode: e.target.checked })
                      }
                    />
                    <span>
                      <strong>{t.nightmareMode}</strong> — {t.nightmareDesc}
                    </span>
                  </label>
                  <label className="pause-check-row">
                    <input
                      type="checkbox"
                      checked={gs.saveData.speedrunMode}
                      onChange={(e) =>
                        gameState.updateSettings({ speedrunMode: e.target.checked })
                      }
                    />
                    <span>{t.speedrunMode}</span>
                  </label>
                  {gs.saveData.bestTimeSeconds !== null && (
                    <div className="best-time-pill">
                      {t.bestTime(formatBestTime(gs.saveData.bestTimeSeconds))}
                    </div>
                  )}
                </div>

                <label className="pause-check-row">
                  <input
                    type="checkbox"
                    checked={gs.saveData.ttsEnabled}
                    onChange={(e) =>
                      gameState.updateSettings({ ttsEnabled: e.target.checked })
                    }
                  />
                  <span>{t3.ttsEnabled}</span>
                </label>

                <label className="pause-check-row">
                  <input
                    type="checkbox"
                    checked={gs.saveData.reduceGlitch}
                    onChange={(e) =>
                      gameState.updateSettings({ reduceGlitch: e.target.checked })
                    }
                  />
                  <span>{t.reduceGlitch}</span>
                </label>
              </div>
            )}

            {activeTab === 'endings' && (
              <div className="pause-endings-stack">
                <div className="pause-group-title">
                  {t.endingsHeader(gs.saveData.unlockedEndings.length)}
                </div>
                {ALL_ENDINGS.map((id) => {
                  const unlocked = gs.saveData.unlockedEndings.includes(id);
                  return (
                    <div key={id} className={`ending-card ${unlocked ? 'unlocked' : ''}`}>
                      <div className="ending-card-head">
                        <span>{unlocked ? '★' : '☆'}</span>
                        <strong>{unlocked ? t.endingNames[id] : t.lockedEnding}</strong>
                      </div>
                      <p>{unlocked ? t.endingDescs[id] : t.endingHints[id]}</p>
                    </div>
                  );
                })}
              </div>
            )}

            {activeTab === 'achievements' && (
              <div className="pause-endings-stack">
                <div className="pause-group-title">
                  {t.achievementsHeader(gs.saveData.achievements.length)}
                </div>
                {ALL_ACHIEVEMENTS.map((id) => {
                  const unlocked = gs.saveData.achievements.includes(id);
                  const achName =
                    id === 'quiz_friend'
                      ? t3.quiz_friend_name
                      : id === 'tape_decoder'
                      ? t3.tape_decoder_name
                      : t.achNames[id];
                  const achDesc =
                    id === 'quiz_friend'
                      ? t3.quiz_friend_desc
                      : id === 'tape_decoder'
                      ? t3.tape_decoder_desc
                      : t.achDescs[id];
                  return (
                    <div key={id} className={`ending-card ${unlocked ? 'unlocked' : ''}`}>
                      <div className="ending-card-head">
                        <span>{unlocked ? '🏆' : '🔒'}</span>
                        <strong>{unlocked ? achName : t.lockedAch}</strong>
                      </div>
                      <p>{achDesc}</p>
                    </div>
                  );
                })}
              </div>
            )}

            {activeTab === 'help' && (
              <div className="pause-help-stack">
                {t.helpItems.map((item, idx) => (
                  <div key={idx} className="help-row">
                    <span className="help-key">{item.key}</span>
                    <span className="help-desc">{item.desc}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="pause-footer">
            <button className="win98-btn primary-install-btn" onClick={handleClose}>
              {t.resumeBtn}
            </button>

            {!confirmRestart ? (
              <button
                className="win98-btn danger-btn"
                onClick={() => {
                  audioSynth.playClick();
                  setConfirmRestart(true);
                }}
              >
                {t.restartBtn}
              </button>
            ) : (
              <div className="restart-confirm-group">
                <button className="win98-btn danger-btn" onClick={handleRestart}>
                  ✓ {t.restartConfirm}
                </button>
                <button
                  className="win98-btn"
                  onClick={() => {
                    audioSynth.playClick();
                    setConfirmRestart(false);
                  }}
                >
                  {t.cancelBtn}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
