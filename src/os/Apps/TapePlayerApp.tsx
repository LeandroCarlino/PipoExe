import React, { useEffect, useState } from 'react';
import { audioSynth } from '../../game/AudioSynth';
import { gameState } from '../../game/GameState';
import { pipoAI } from '../../game/PipoAI';
import { voiceEngine } from '../../game/VoiceEngine';

export const TapePlayerApp: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [freq, setFreq] = useState(32);
  const [playing, setPlaying] = useState(false);
  const [bars, setBars] = useState<number[]>([20, 45, 30, 60, 25, 50, 35, 40]);
  const [, setTick] = useState(0);

  useEffect(() => {
    return gameState.subscribe(() => setTick((t) => t + 1));
  }, []);

  useEffect(() => {
    if (!playing) return;
    const iv = window.setInterval(() => {
      setBars(
        Array.from({ length: 8 }, () => Math.floor(18 + Math.random() * 78))
      );
    }, 130);
    return () => window.clearInterval(iv);
  }, [playing]);

  const gs = gameState.getState();
  const tt = gameState.t3().tapes;
  const current = tt.list[selectedIdx] ?? tt.list[0];
  const isTuned = freq >= 68 && freq <= 76;

  const handlePlay = () => {
    audioSynth.playTapeClick();
    if (playing) {
      setPlaying(false);
      voiceEngine.stop();
      return;
    }

    setPlaying(true);
    if (isTuned) {
      const spoken = current.clearText(gs.activePassword);
      voiceEngine.speak(spoken, {
        locale: gs.saveData.locale,
        mood: 'happy',
        volume: gs.saveData.voiceVolume,
        enabled: gs.saveData.ttsEnabled,
        role: 'vera',
        force: true,
      });
      if (current.id === 'tape_3') {
        gameState.markTapeDecoded();
        pipoAI.onTapeDecoded();
      }
    } else {
      audioSynth.playError();
    }
  };

  return (
    <div className="tapes-app">
      <div className="winamp-deck">
        <div className="winamp-top">
          <div className="winamp-lcd">
            <span className="winamp-track">{current.label}</span>
            <span className="winamp-dur">{current.duration}</span>
          </div>
          <div className="winamp-bars">
            {bars.map((h, i) => (
              <div
                key={i}
                className="winamp-bar"
                style={{
                  height: `${playing ? h : 10}%`,
                  background: isTuned ? '#5dff8b' : '#ff5252',
                }}
              />
            ))}
          </div>
        </div>

        <div className="winamp-tuner">
          <label>
            {tt.freqLabel} <strong>{freq}%</strong>
          </label>
          <input
            type="range"
            min={0}
            max={100}
            value={freq}
            onChange={(e) => setFreq(parseInt(e.target.value, 10))}
          />
          <span className={isTuned ? 'tuner-ok' : 'tuner-bad'}>
            {isTuned ? tt.tunedBadge : tt.staticBadge}
          </span>
        </div>

        <div className="winamp-controls">
          <button className="win98-btn primary-install-btn" onClick={handlePlay}>
            {playing ? tt.stopBtn : tt.playBtn}
          </button>
          <span className="winamp-sub">{tt.subtitle}</span>
        </div>
      </div>

      <div className="tapes-list">
        {tt.list.map((tape, idx) => (
          <button
            key={tape.id}
            className={`tape-row ${idx === selectedIdx ? 'active' : ''}`}
            onClick={() => {
              audioSynth.playTapeClick();
              setSelectedIdx(idx);
              setPlaying(false);
              voiceEngine.stop();
            }}
          >
            <span>📼 {tape.label}</span>
            <span>{tape.duration}</span>
          </button>
        ))}
      </div>

      <div className="tapes-transcript">
        <div className="transcript-title">{tt.transcriptLabel}</div>
        <p>
          {playing
            ? isTuned
              ? current.clearText(gs.activePassword)
              : current.noisyText
            : '...'}
        </p>
      </div>
    </div>
  );
};
