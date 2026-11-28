import { getTranslations } from '../i18n/translations';
import { EndingId, GamePhase, Locale, PipoMood } from '../os/types';

function makeFaviconSvg(shell: string, eye: string, angry = false, heart = false): string {
  const face = heart
    ? `<circle cx="12" cy="15" r="2.5" fill="#ff3377"/><circle cx="20" cy="15" r="2.5" fill="#ff3377"/><path d="M12 21 Q16 24 20 21" stroke="#ff3377" stroke-width="2" fill="none"/>`
    : angry
    ? `<polygon points="9,12 15,15 9,17" fill="${eye}"/><polygon points="23,12 17,15 23,17" fill="${eye}"/><line x1="11" y1="21" x2="21" y2="21" stroke="${eye}" stroke-width="2"/>`
    : `<rect x="11" y="13" width="3" height="4" fill="${eye}"/><rect x="18" y="13" width="3" height="4" fill="${eye}"/><path d="M12 21 Q16 24 20 21" stroke="${eye}" stroke-width="2" fill="none"/>`;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="4" fill="#008080"/><rect x="5" y="7" width="22" height="19" rx="4" fill="${shell}" stroke="#000" stroke-width="2"/>${face}</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

let lastAppliedKey = '';
let glitchIdx = 0;

export function syncBrowserTab(
  phase: GamePhase,
  mood: PipoMood,
  isFrozen: boolean,
  ending: EndingId | null,
  reduceGlitch: boolean,
  locale: Locale
): void {
  if (typeof document === 'undefined') return;
  const tab = getTranslations(locale).tab;

  let title = tab.defaultTitle;
  let iconUrl = makeFaviconSvg('#7fffa8', '#000');
  let key = `${locale}_${phase}_${isFrozen}_${ending}_${mood === 'sad'}`;

  if (ending === 'good') {
    title = tab.good;
    iconUrl = makeFaviconSvg('#c0c0c0', '#555');
  } else if (ending === 'bad') {
    title = tab.bad;
    iconUrl = makeFaviconSvg('#0000aa', '#ffffff', true);
  } else if (ending === 'secret') {
    title = tab.secret;
    iconUrl = makeFaviconSvg('#ffb3d9', '#ff3377', false, true);
  } else if (ending === 'floppy') {
    title = tab.floppy;
    iconUrl = makeFaviconSvg('#66e0ff', '#000');
  } else if (ending === 'format') {
    title = tab.format;
    iconUrl = makeFaviconSvg('#222', '#ff5252', true);
  } else if (ending === 'repair') {
    title = tab.repair;
    iconUrl = makeFaviconSvg('#7fffa8', '#000080');
  } else if (isFrozen) {
    title = tab.frozen;
    iconUrl = makeFaviconSvg('#a6e9ff', '#005b82');
  } else if (phase === 'phase2_suspicious') {
    title = tab.phase2;
    iconUrl = makeFaviconSvg('#b8f28b', '#000');
  } else if (phase === 'phase3_panic') {
    title = tab.phase3;
    iconUrl = makeFaviconSvg('#ff7b7b', '#2b0000', true);
  } else if (phase === 'phase4_boss') {
    if (reduceGlitch) {
      title = tab.phase4Safe;
    } else {
      glitchIdx = (glitchIdx + 1) % tab.glitchTitles.length;
      title = tab.glitchTitles[glitchIdx];
      key = `${locale}_phase4_${glitchIdx}`;
    }
    iconUrl = makeFaviconSvg('#ff2a6d', '#05d9e8', true);
  } else if (mood === 'sad') {
    title = tab.sad;
    iconUrl = makeFaviconSvg('#89c4f4', '#000');
  }

  if (key === lastAppliedKey) return;
  lastAppliedKey = key;

  document.title = title;
  let link = document.querySelector<HTMLLinkElement>("link[rel='icon']");
  if (!link) {
    link = document.createElement('link');
    link.rel = 'icon';
    document.head.appendChild(link);
  }
  link.href = iconUrl;
}
