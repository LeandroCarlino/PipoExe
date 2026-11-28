import React from 'react';
import { IconKind } from '../os/types';

interface RetroIconProps {
  kind: IconKind;
  size?: number;
}

export const RetroIcon: React.FC<RetroIconProps> = ({ kind, size = 32 }) => {
  switch (kind) {
    case 'pc':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" shapeRendering="crispEdges">
          <rect x="3" y="4" width="26" height="18" fill="#c0c0c0" stroke="#000" strokeWidth="1.5" />
          <rect x="6" y="7" width="20" height="12" fill="#008080" stroke="#404040" strokeWidth="1" />
          <rect x="8" y="9" width="6" height="2" fill="#7fffa8" />
          <rect x="11" y="22" width="10" height="3" fill="#808080" stroke="#000" strokeWidth="1" />
          <rect x="6" y="25" width="20" height="4" fill="#c0c0c0" stroke="#000" strokeWidth="1.5" />
          <rect x="21" y="26" width="3" height="2" fill="#00aa00" />
        </svg>
      );

    case 'folder':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" shapeRendering="crispEdges">
          <path d="M2 8 H12 L15 11 H30 V27 H2 Z" fill="#f7d560" stroke="#000" strokeWidth="1.5" />
          <path d="M3 12 H29 V26 H3 Z" fill="#ffe484" />
          <line x1="3" y1="12" x2="29" y2="12" stroke="#c29b27" strokeWidth="1.5" />
        </svg>
      );

    case 'folder_locked':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" shapeRendering="crispEdges">
          <path d="M2 8 H12 L15 11 H30 V27 H2 Z" fill="#d9a54c" stroke="#000" strokeWidth="1.5" />
          <rect x="12" y="16" width="10" height="9" fill="#c0c0c0" stroke="#000" strokeWidth="1.5" />
          <path d="M14 16 V13 C14 11 20 11 20 13 V16" fill="none" stroke="#000" strokeWidth="2" />
          <rect x="16" y="19" width="2" height="3" fill="#000" />
        </svg>
      );

    case 'recycle_empty':
    case 'recycle_full':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" shapeRendering="crispEdges">
          <path d="M7 9 H25 L23 28 H9 Z" fill="#d8e0e0" stroke="#000" strokeWidth="1.5" />
          <rect x="5" y="6" width="22" height="3" fill="#c0c0c0" stroke="#000" strokeWidth="1.5" />
          <rect x="12" y="3" width="8" height="3" fill="#c0c0c0" stroke="#000" strokeWidth="1.5" />
          <line x1="12" y1="12" x2="12" y2="25" stroke="#5a7a7a" strokeWidth="1.5" />
          <line x1="16" y1="12" x2="16" y2="25" stroke="#5a7a7a" strokeWidth="1.5" />
          <line x1="20" y1="12" x2="20" y2="25" stroke="#5a7a7a" strokeWidth="1.5" />
          {kind === 'recycle_full' && (
            <>
              <rect x="9" y="4" width="6" height="5" fill="#fff" stroke="#000" strokeWidth="1" />
              <rect x="16" y="3" width="6" height="6" fill="#ff99aa" stroke="#000" strokeWidth="1" />
            </>
          )}
        </svg>
      );

    case 'notepad':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" shapeRendering="crispEdges">
          <path d="M6 3 H20 L26 9 V29 H6 Z" fill="#ffffff" stroke="#000" strokeWidth="1.5" />
          <path d="M20 3 V9 H26" fill="#d8d8d8" stroke="#000" strokeWidth="1.5" />
          <line x1="9" y1="13" x2="22" y2="13" stroke="#000080" strokeWidth="1.5" />
          <line x1="9" y1="17" x2="22" y2="17" stroke="#555" strokeWidth="1.5" />
          <line x1="9" y1="21" x2="19" y2="21" stroke="#555" strokeWidth="1.5" />
          <line x1="9" y1="25" x2="21" y2="25" stroke="#555" strokeWidth="1.5" />
        </svg>
      );

    case 'heart':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" shapeRendering="crispEdges">
          <path d="M6 3 H20 L26 9 V29 H6 Z" fill="#fff5f7" stroke="#000" strokeWidth="1.5" />
          <path d="M20 3 V9 H26" fill="#ffd1dc" stroke="#000" strokeWidth="1.5" />
          <path
            d="M16 24 L10 18 C8 16 8 13 11 12 C13 11 15 12 16 14 C17 12 19 11 21 12 C24 13 24 16 22 18 Z"
            fill="#e6396b"
            stroke="#000"
            strokeWidth="1.2"
          />
        </svg>
      );

    case 'dll':
    case 'sys':
    case 'dat': {
      const accent = kind === 'dll' ? '#e63946' : kind === 'sys' ? '#7b2cbf' : '#ff8c00';
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" shapeRendering="crispEdges">
          <path d="M5 3 H21 L27 9 V29 H5 Z" fill="#e6e6e6" stroke="#000" strokeWidth="1.5" />
          <path d="M21 3 V9 H27" fill="#b0b0b0" stroke="#000" strokeWidth="1.5" />
          <rect x="8" y="12" width="16" height="12" fill={accent} stroke="#000" strokeWidth="1.5" />
          <circle cx="16" cy="18" r="3" fill="#fff" stroke="#000" strokeWidth="1" />
          <rect x="14" y="13" width="4" height="2" fill="#000" />
        </svg>
      );
    }

    case 'clone':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" shapeRendering="crispEdges">
          <path d="M5 3 H21 L27 9 V29 H5 Z" fill="#2d112b" stroke="#ff2a6d" strokeWidth="1.5" />
          <rect x="9" y="11" width="4" height="4" fill="#ff2a6d" />
          <rect x="19" y="11" width="4" height="4" fill="#ff2a6d" />
          <path d="M10 21 H22" stroke="#05d9e8" strokeWidth="2" />
          <rect x="13" y="17" width="6" height="2" fill="#fff" />
        </svg>
      );

    case 'pipo':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" shapeRendering="crispEdges">
          <line x1="16" y1="3" x2="16" y2="8" stroke="#000" strokeWidth="2" />
          <circle cx="16" cy="3" r="2.2" fill="#ffea00" stroke="#000" strokeWidth="1" />
          <rect x="5" y="8" width="22" height="19" rx="4" fill="#7fffa8" stroke="#000" strokeWidth="1.8" />
          <rect x="8" y="11" width="16" height="11" rx="2" fill="#132a24" />
          <rect x="11" y="14" width="3" height="4" fill="#7fffa8" />
          <rect x="18" y="14" width="3" height="4" fill="#7fffa8" />
          <path d="M13 20 Q16 22 19 20" stroke="#7fffa8" strokeWidth="1.5" fill="none" />
        </svg>
      );

    case 'cmd':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" shapeRendering="crispEdges">
          <rect x="2" y="4" width="28" height="24" fill="#000" stroke="#c0c0c0" strokeWidth="2" />
          <rect x="4" y="6" width="24" height="4" fill="#000080" />
          <text x="6" y="21" fill="#00ff66" fontFamily="monospace" fontSize="11" fontWeight="bold">
            C:\&gt;
          </text>
        </svg>
      );

    case 'taskmgr':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" shapeRendering="crispEdges">
          <rect x="2" y="4" width="28" height="24" fill="#c0c0c0" stroke="#000" strokeWidth="1.5" />
          <rect x="5" y="8" width="22" height="16" fill="#001a00" stroke="#404040" strokeWidth="1" />
          <polyline
            points="6,20 10,20 12,13 15,22 18,10 21,18 26,18"
            fill="none"
            stroke="#00ff55"
            strokeWidth="2"
          />
        </svg>
      );

    case 'mail':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" shapeRendering="crispEdges">
          <rect x="3" y="7" width="26" height="18" fill="#ffffff" stroke="#000" strokeWidth="1.5" />
          <polyline points="3,8 16,18 29,8" fill="none" stroke="#000080" strokeWidth="2" />
          <circle cx="24" cy="9" r="4" fill="#ff3b3b" stroke="#000" strokeWidth="1" />
        </svg>
      );

    case 'chat':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" shapeRendering="crispEdges">
          <path d="M3 5 H25 V19 H12 L6 24 V19 H3 Z" fill="#a8e6ff" stroke="#000" strokeWidth="1.5" />
          <rect x="8" y="10" width="12" height="2" fill="#000080" />
          <rect x="8" y="14" width="9" height="2" fill="#000080" />
          <circle cx="25" cy="23" r="5" fill="#7fffa8" stroke="#000" strokeWidth="1.5" />
        </svg>
      );

    case 'mines':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" shapeRendering="crispEdges">
          <rect x="3" y="3" width="26" height="26" fill="#c0c0c0" stroke="#000" strokeWidth="1.5" />
          <circle cx="16" cy="16" r="7" fill="#111" />
          <line x1="16" y1="5" x2="16" y2="27" stroke="#111" strokeWidth="2.5" />
          <line x1="5" y1="16" x2="27" y2="16" stroke="#111" strokeWidth="2.5" />
          <line x1="8" y1="8" x2="24" y2="24" stroke="#111" strokeWidth="2" />
          <line x1="24" y1="8" x2="8" y2="24" stroke="#111" strokeWidth="2" />
          <rect x="13" y="12" width="3" height="3" fill="#fff" />
        </svg>
      );

    case 'defrag':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" shapeRendering="crispEdges">
          <rect x="3" y="4" width="26" height="24" fill="#e6e6e6" stroke="#000" strokeWidth="1.5" />
          <rect x="6" y="8" width="5" height="5" fill="#2ecc71" stroke="#000" strokeWidth="1" />
          <rect x="13" y="8" width="5" height="5" fill="#3498db" stroke="#000" strokeWidth="1" />
          <rect x="20" y="8" width="5" height="5" fill="#ff2a6d" stroke="#000" strokeWidth="1" />
          <rect x="6" y="15" width="5" height="5" fill="#ff2a6d" stroke="#000" strokeWidth="1" />
          <rect x="13" y="15" width="5" height="5" fill="#2ecc71" stroke="#000" strokeWidth="1" />
          <rect x="20" y="15" width="5" height="5" fill="#3498db" stroke="#000" strokeWidth="1" />
          <rect x="6" y="22" width="19" height="3" fill="#000080" />
        </svg>
      );

    case 'image':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" shapeRendering="crispEdges">
          <rect x="3" y="5" width="26" height="22" fill="#fff" stroke="#000" strokeWidth="1.5" />
          <rect x="5" y="7" width="22" height="18" fill="#6bc5f8" />
          <circle cx="11" cy="12" r="3" fill="#ffe640" />
          <polygon points="5,25 13,15 20,25" fill="#2e8b57" />
          <polygon points="15,25 21,17 27,25" fill="#1e6b40" />
        </svg>
      );

    case 'customize':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" shapeRendering="crispEdges">
          <rect x="3" y="4" width="26" height="19" fill="#c0c0c0" stroke="#000" strokeWidth="1.5" />
          <rect x="6" y="7" width="20" height="13" fill="#ff70a6" />
          <rect x="6" y="7" width="10" height="7" fill="#008080" />
          <rect x="16" y="14" width="10" height="6" fill="#ffe640" />
          <rect x="11" y="23" width="10" height="5" fill="#808080" stroke="#000" strokeWidth="1" />
        </svg>
      );

    case 'floppy':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" shapeRendering="crispEdges">
          <path d="M4 4 H25 L28 7 V28 H4 Z" fill="#1b4f9c" stroke="#000" strokeWidth="1.5" />
          <rect x="9" y="4" width="12" height="9" fill="#d8d8d8" stroke="#000" strokeWidth="1" />
          <rect x="16" y="5" width="3" height="6" fill="#1b4f9c" />
          <rect x="7" y="16" width="18" height="11" fill="#fff" stroke="#000" strokeWidth="1" />
          <line x1="9" y1="20" x2="23" y2="20" stroke="#ff2a6d" strokeWidth="1.5" />
        </svg>
      );

    case 'patch':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" shapeRendering="crispEdges">
          <path d="M5 3 H21 L27 9 V29 H5 Z" fill="#e6fff0" stroke="#000" strokeWidth="1.5" />
          <path d="M21 3 V9 H27" fill="#99e6b8" stroke="#000" strokeWidth="1.5" />
          <rect x="14" y="12" width="4" height="12" fill="#00a844" />
          <rect x="10" y="16" width="12" height="4" fill="#00a844" />
        </svg>
      );

    case 'browser':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" shapeRendering="crispEdges">
          <circle cx="16" cy="16" r="12" fill="#1e88e5" stroke="#000" strokeWidth="1.5" />
          <ellipse cx="16" cy="16" rx="6" ry="12" fill="none" stroke="#b3e5fc" strokeWidth="1.4" />
          <line x1="4" y1="16" x2="28" y2="16" stroke="#b3e5fc" strokeWidth="1.4" />
          <path d="M4 21 Q16 10 28 11" fill="none" stroke="#ffe640" strokeWidth="2.5" />
        </svg>
      );

    case 'quiz':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" shapeRendering="crispEdges">
          <rect x="4" y="4" width="24" height="24" rx="3" fill="#fff59d" stroke="#000" strokeWidth="1.5" />
          <path d="M16 13 L12 9 C10 7 8 9 9 12 L16 19 L23 12 C24 9 22 7 20 9 Z" fill="#ff3b6b" />
          <rect x="9" y="22" width="14" height="2.5" fill="#000080" />
        </svg>
      );

    case 'tapes':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" shapeRendering="crispEdges">
          <rect x="3" y="7" width="26" height="18" rx="2" fill="#2c3e50" stroke="#000" strokeWidth="1.5" />
          <rect x="6" y="10" width="20" height="7" fill="#ecf0f1" />
          <circle cx="11" cy="13.5" r="2.2" fill="#000" />
          <circle cx="21" cy="13.5" r="2.2" fill="#000" />
          <polygon points="8,25 10,21 22,21 24,25" fill="#7f8c8d" />
        </svg>
      );

    case 'paint':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" shapeRendering="crispEdges">
          <rect x="4" y="4" width="24" height="24" fill="#fff" stroke="#000" strokeWidth="1.5" />
          <circle cx="11" cy="12" r="3" fill="#ff3b3b" />
          <circle cx="20" cy="11" r="3" fill="#ffe640" />
          <circle cx="12" cy="21" r="3" fill="#2ecc71" />
          <line x1="17" y1="24" x2="26" y2="15" stroke="#000080" strokeWidth="3" />
        </svg>
      );

    case 'warning':
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" shapeRendering="crispEdges">
          <polygon points="16,3 30,28 2,28" fill="#ffe135" stroke="#000" strokeWidth="2" />
          <rect x="14.5" y="11" width="3" height="9" fill="#000" />
          <rect x="14.5" y="22" width="3" height="3" fill="#000" />
        </svg>
      );
  }
};
