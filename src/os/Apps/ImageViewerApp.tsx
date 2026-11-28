import React, { useEffect, useState } from 'react';
import { audioSynth } from '../../game/AudioSynth';
import { gameState } from '../../game/GameState';
import { fileSystem } from '../FileSystem';

interface ImageViewerAppProps {
  imageNodeId?: string;
}

export const ImageViewerApp: React.FC<ImageViewerAppProps> = ({ imageNodeId }) => {
  const [zoomed, setZoomed] = useState(false);
  const [inverted, setInverted] = useState(false);
  const [, setTick] = useState(0);

  useEffect(() => {
    return gameState.subscribe(() => setTick((t) => t + 1));
  }, []);

  const node = imageNodeId ? fileSystem.getNodeById(imageNodeId) : undefined;
  const ti = gameState.t().imgview;
  const caption = (node && ti.captionMap[node.id]) || node?.name || '';

  return (
    <div className="imgview-app">
      <div className="win98-toolbar">
        <button
          className="win98-btn"
          onClick={() => {
            audioSynth.playClick();
            setZoomed((z) => !z);
          }}
        >
          {zoomed ? ti.zoom100 : ti.zoom150}
        </button>
        <button
          className={`win98-btn ${inverted ? 'locale-active' : ''}`}
          onClick={() => {
            audioSynth.playClick();
            setInverted((v) => !v);
          }}
        >
          {inverted ? ti.normalBtn : ti.invertBtn}
        </button>
      </div>

      <div className="imgview-stage">
        {node?.imageUrl && (
          <div className={`imgview-frame ${zoomed ? 'zoomed' : ''}`}>
            <img
              src={node.imageUrl}
              alt={node.name}
              style={{
                filter: inverted ? 'invert(1) hue-rotate(180deg) contrast(1.15)' : 'none',
              }}
            />
            {inverted && node.secretRevealCode && (
              <div className="imgview-secret-overlay">
                {ti.secretDiagramOverlay}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="win98-statusbar">
        <span>{caption}</span>
      </div>
    </div>
  );
};
