import { useSyncExternalStore } from 'react';
import { BUSINESS_NAME_MAX, DEFAULT_TRADE, TRADES } from '../data/rileyTrades';

/**
 * The visitor's business (name + trade) for the Riley call demos. Set on the Riley
 * page preview and used by every Riley demo on the site. Kept for this browser tab
 * only (sessionStorage) and never sent anywhere.
 */
const KEY = 'azync:business';
const DEFAULT = { name: '', trade: DEFAULT_TRADE };
const listeners = new Set();

const clean = (p) => ({
  name: String(p?.name ?? '').replace(/\s+/g, ' ').trim().slice(0, BUSINESS_NAME_MAX),
  trade: TRADES.some((t) => t.id === p?.trade) ? p.trade : DEFAULT_TRADE,
});

const load = () => {
  try {
    const raw = typeof window !== 'undefined' && window.sessionStorage.getItem(KEY);
    return raw ? clean(JSON.parse(raw)) : DEFAULT;
  } catch {
    return DEFAULT;
  }
};

let profile = load();

export const setBusinessProfile = (patch) => {
  const next = clean({ ...profile, ...patch });
  if (next.name === profile.name && next.trade === profile.trade) return;
  profile = next;
  try {
    window.sessionStorage.setItem(KEY, JSON.stringify(profile));
  } catch {
    /* storage unavailable (private mode etc.): keep it in memory only */
  }
  listeners.forEach((l) => l());
};

export const resetBusinessProfile = () => setBusinessProfile(DEFAULT);

const subscribe = (l) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export const useBusinessProfile = () => useSyncExternalStore(subscribe, () => profile, () => DEFAULT);
