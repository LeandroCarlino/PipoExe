import React, { useEffect, useState } from 'react';
import { RetroIcon } from '../../components/RetroIcons';
import { audioSynth } from '../../game/AudioSynth';
import { gameState } from '../../game/GameState';

const PAGES = [
  'http://www.geocities.com/pipo_fans98/',
  'http://intranet.lab98.net/archivo/',
  'http://intranet.lab98.net/registros/',
  'http://www.foromascotas98.org/hilo_404.html',
  'http://www.clima1998.com/',
  'http://pipo.exe/mi_mundo/',
] as const;

type PageUrl = (typeof PAGES)[number];

const COLOR_HEX: Record<string, string> = {
  azul: '#1565c0',
  rosa: '#d81b60',
  verde: '#007a43',
  rojo: '#b71c1c',
};

export const BrowserApp: React.FC = () => {
  const [history, setHistory] = useState<PageUrl[]>([PAGES[0]]);
  const [histIdx, setHistIdx] = useState(0);
  const [, setTick] = useState(0);

  useEffect(() => {
    return gameState.subscribe(() => setTick((t) => t + 1));
  }, []);

  const currentUrl = history[histIdx] ?? PAGES[0];
  const gs = gameState.getState();
  const tb = gameState.t3().browser;

  const navigate = (url: PageUrl) => {
    if (url === currentUrl) return;
    audioSynth.playClick();
    const nextHist = [...history.slice(0, histIdx + 1), url];
    setHistory(nextHist);
    setHistIdx(nextHist.length - 1);
  };

  const goBack = () => {
    if (histIdx <= 0) return;
    audioSynth.playClick();
    setHistIdx(histIdx - 1);
  };

  const goForward = () => {
    if (histIdx >= history.length - 1) return;
    audioSynth.playClick();
    setHistIdx(histIdx + 1);
  };

  const renderPage = () => {
    const colorKey = gs.saveData.playerColor ?? 'verde';
    const accent = COLOR_HEX[colorKey] ?? '#007a43';
    const corrupt = gs.pipoInstalled && gs.phase === 'phase4_boss' && !gs.saveData.reduceGlitch;

    switch (currentUrl) {
      case 'http://www.geocities.com/pipo_fans98/':
        return (
          <div className="ie-page ie-geocities">
            <div className="ie-marquee">{tb.geoMarquee}</div>
            <h2>{tb.geoTitle}</h2>
            <p>{tb.geoIntro}</p>
            <div className="ie-counter">{tb.geoCounter}</div>
            <div className="ie-links-box">
              <strong>{tb.geoLinksTitle}</strong>
              <button className="ie-link" onClick={() => navigate(PAGES[1])}>
                → {tb.bmLab}
              </button>
              <button className="ie-link" onClick={() => navigate(PAGES[3])}>
                → {tb.bmForum}
              </button>
            </div>
          </div>
        );

      case 'http://intranet.lab98.net/archivo/':
        return (
          <div className="ie-page ie-lab">
            <div className="ie-lab-badge">LAB-98 INTRANET // CLASSIFIED</div>
            <h2>{tb.labTitle}</h2>
            <p>{tb.labBody1}</p>
            <div className="ie-code-box">{tb.labTapeHint}</div>
            <p>{tb.labBody2}</p>
            <button className="ie-link" onClick={() => navigate(PAGES[2])}>
              → {tb.bmLogs}
            </button>
          </div>
        );

      case 'http://intranet.lab98.net/registros/':
        return (
          <div className="ie-page ie-lab">
            <div className="ie-lab-badge">SUBJECT LOGS // 1998</div>
            <h2>{tb.logsTitle}</h2>
            <ul className="ie-log-list">
              {tb.logsList.map((entry, idx) => (
                <li key={idx}>{entry}</li>
              ))}
            </ul>
          </div>
        );

      case 'http://www.foromascotas98.org/hilo_404.html':
        return (
          <div className="ie-page ie-forum">
            <h2>{tb.forumTitle}</h2>
            {tb.forumPosts.map((post, idx) => (
              <div key={idx} className="ie-forum-post">
                <div className="ie-post-author">{post.author}</div>
                <p>{post.text}</p>
              </div>
            ))}
          </div>
        );

      case 'http://www.clima1998.com/':
        return (
          <div className={`ie-page ie-weather ${corrupt ? 'ie-corrupt' : ''}`}>
            <h2>{corrupt ? tb.weatherCorruptTitle : tb.weatherTitle}</h2>
            <p>{corrupt ? tb.weatherCorruptBody : tb.weatherBody}</p>
          </div>
        );

      case 'http://pipo.exe/mi_mundo/':
        return (
          <div
            className="ie-page ie-shrine"
            style={{ borderColor: accent, background: `${accent}18` }}
          >
            <div className="ie-shrine-head" style={{ color: accent }}>
              <RetroIcon kind="pipo" size={44} />
              <h2>{tb.shrineTitle}</h2>
            </div>
            <p>{tb.shrineBody(colorKey, gs.saveData.playerPromise)}</p>
            <div className="ie-shrine-badge" style={{ background: accent }}>
              {tb.shrineFooter}
            </div>
          </div>
        );
    }
  };

  return (
    <div className="browser-app">
      <div className="win98-toolbar">
        <button className="win98-btn" disabled={histIdx <= 0} onClick={goBack}>
          ◀
        </button>
        <button
          className="win98-btn"
          disabled={histIdx >= history.length - 1}
          onClick={goForward}
        >
          ▶
        </button>
        <div className="explorer-address">
          <span>URL:</span>
          <input className="win98-input" value={currentUrl} readOnly />
        </div>
      </div>

      <div className="ie-bookmarks">
        <button className="win98-btn mini-btn" onClick={() => navigate(PAGES[0])}>
          {tb.bmHome}
        </button>
        <button className="win98-btn mini-btn" onClick={() => navigate(PAGES[1])}>
          {tb.bmLab}
        </button>
        <button className="win98-btn mini-btn" onClick={() => navigate(PAGES[3])}>
          {tb.bmForum}
        </button>
        <button className="win98-btn mini-btn" onClick={() => navigate(PAGES[4])}>
          {tb.bmWeather}
        </button>
        <button className="win98-btn mini-btn" onClick={() => navigate(PAGES[5])}>
          ♥ {tb.bmShrine}
        </button>
      </div>

      <div className="ie-viewport">{renderPage()}</div>
    </div>
  );
};
