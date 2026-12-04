import { useSyncExternalStore } from 'react';
import { SOFIA } from '../data/sofia';

/**
 * Loads the live Sofía chat (Botpress, ~1 MB) only when it's needed: when the live chat
 * section comes near the screen, or when someone shows interest in a "Chat with Sofía"
 * button. It's started once per visit in embedded mode, so the chat appears inside
 * #sofia-live-chat whenever that element is on the page (and nowhere else).
 */
let status = 'idle'; // idle | loading | ready | error
let loader = null;
const listeners = new Set();

const setStatus = (next) => {
  status = next;
  listeners.forEach((l) => l());
};

const loadScript = () =>
  new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = SOFIA.scriptUrl;
    s.async = true;
    s.onload = () => (window.botpress ? resolve(window.botpress) : reject(new Error('Botpress unavailable')));
    s.onerror = () => {
      s.remove();
      reject(new Error('Botpress script failed to load'));
    };
    document.head.appendChild(s);
  });

export const loadSofia = () => {
  // The prerender step snapshots pages; keep third-party chat markup out of those snapshots.
  if (typeof window === 'undefined' || window.__PRERENDER__) return Promise.resolve(null);
  if (!loader) {
    setStatus('loading');
    loader = loadScript()
      .then((bp) => {
        bp.on('webchat:ready', () => setStatus('ready'));
        bp.init({
          botId: SOFIA.botId,
          clientId: SOFIA.clientId,
          configuration: {
            ...SOFIA.configuration,
            botAvatar: `${window.location.origin}/sofia-avatar.svg`,
            embeddedChatId: SOFIA.chatId,
          },
        });
        return bp;
      })
      .catch((err) => {
        loader = null;
        setStatus('error');
        throw err;
      });
  }
  return loader;
};

export const preloadSofia = () => {
  loadSofia().catch(() => {});
};

/** Spread onto any "Chat with Sofía" link: starts loading on hover, focus or touch. */
export const sofiaIntent = {
  onPointerEnter: preloadSofia,
  onFocus: preloadSofia,
  onTouchStart: preloadSofia,
};

const whenReady = () =>
  status === 'ready'
    ? Promise.resolve()
    : new Promise((resolve) => {
        const check = () => {
          if (status === 'ready') {
            listeners.delete(check);
            resolve();
          }
        };
        listeners.add(check);
      });

/** Sends a message to Sofía as the visitor (loads her first if needed). */
export const askSofia = async (text) => {
  const bp = await loadSofia();
  if (!bp) return;
  await whenReady();
  bp.sendMessage(text);
};

const subscribe = (l) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export const useSofiaStatus = () => useSyncExternalStore(subscribe, () => status, () => 'idle');
