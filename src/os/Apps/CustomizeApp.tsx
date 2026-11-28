import React, { useEffect, useState } from 'react';
import { audioSynth } from '../../game/AudioSynth';
import { gameState } from '../../game/GameState';
import { pipoAI } from '../../game/PipoAI';
import { ThemeId, WallpaperId } from '../types';

const WALLPAPER_IDS: WallpaperId[] = [
  'teal98',
  'clouds98',
  'starry98',
  'vaporwave',
  'matrix',
  'pipo_pattern',
];

const THEME_IDS: ThemeId[] = ['win98', 'hacker', 'y2k_pink', 'amber_crt'];

export const CustomizeApp: React.FC = () => {
  const [, setTick] = useState(0);

  useEffect(() => {
    return gameState.subscribe(() => setTick((t) => t + 1));
  }, []);

  const gs = gameState.getState();
  const tc = gameState.t().customize;
  const currentWp = gs.saveData.wallpaper;
  const currentTheme = gs.saveData.theme;

  const pickWallpaper = (wp: WallpaperId) => {
    audioSynth.playClick();
    gameState.updateSettings({ wallpaper: wp });
    pipoAI.onCustomizeChanged(tc.wallpapers[wp]);
  };

  const pickTheme = (th: ThemeId) => {
    audioSynth.playClick();
    gameState.updateSettings({ theme: th });
  };

  return (
    <div className="customize-app">
      <div className="customize-preview-wrap">
        <div className="preview-label">{tc.previewTitle}</div>
        <div className={`crt-mini-monitor wp-${currentWp} theme-${currentTheme}`}>
          <div className="crt-mini-window">
            <div className="crt-mini-title" />
            <div className="crt-mini-body" />
          </div>
          <div className="crt-mini-bar" />
        </div>
      </div>

      <div className="customize-columns">
        <div className="customize-box">
          <div className="customize-box-title">{tc.wallpaperTitle}</div>
          <div className="customize-list">
            {WALLPAPER_IDS.map((wp) => (
              <button
                key={wp}
                className={`customize-opt ${currentWp === wp ? 'active' : ''}`}
                onClick={() => pickWallpaper(wp)}
              >
                {tc.wallpapers[wp]}
              </button>
            ))}
          </div>
        </div>

        <div className="customize-box">
          <div className="customize-box-title">{tc.themeTitle}</div>
          <div className="customize-list">
            {THEME_IDS.map((th) => (
              <button
                key={th}
                className={`customize-opt ${currentTheme === th ? 'active' : ''}`}
                onClick={() => pickTheme(th)}
              >
                {tc.themes[th]}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
