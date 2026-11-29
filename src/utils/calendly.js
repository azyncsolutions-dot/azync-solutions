const SCRIPT_SRC = 'https://assets.calendly.com/assets/external/widget.js';
let loader = null;

/** Loads Calendly's widget script once (shared by every caller). */
export const loadCalendly = () => {
  if (typeof window === 'undefined') return Promise.reject(new Error('no window'));
  if (window.Calendly) return Promise.resolve(window.Calendly);
  if (!loader) {
    loader = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = SCRIPT_SRC;
      s.async = true;
      s.onload = () => (window.Calendly ? resolve(window.Calendly) : reject(new Error('Calendly unavailable')));
      s.onerror = (e) => {
        loader = null;
        reject(e);
      };
      document.head.appendChild(s);
    });
  }
  return loader;
};

export const PRELOAD_EVENT = 'azync:preload-booking';

/** Preloads only our own Contact page code (no third-party requests). */
export const preloadContactPage = () => {
  import('../pages/Contact').catch(() => {});
};

/**
 * Called only when a visitor shows booking interest (hovers/taps a booking or
 * contact button, or opens /contact). Starts loading Calendly: its script and,
 * via PRELOAD_EVENT, the persistent calendar in the layout. Nothing from Calendly
 * is requested before this. Safe to call often.
 */
let warmed = false;
export const preloadBooking = () => {
  if (warmed) return;
  warmed = true;
  window.dispatchEvent(new Event(PRELOAD_EVENT));
  loadCalendly().catch(() => {
    warmed = false;
  });
  preloadContactPage();
};

/** Spread onto any booking/contact link: starts preloading on hover, focus or touch. */
export const bookingIntent = {
  onPointerEnter: preloadBooking,
  onFocus: preloadBooking,
  onTouchStart: preloadBooking,
};
