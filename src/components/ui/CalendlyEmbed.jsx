import { useEffect, useRef, useState } from 'react';
import { CalendarCheck, ArrowUpRight } from 'lucide-react';
import { CALENDLY_URL } from '../../data/site';
import { loadCalendly } from '../../utils/calendly';

/**
 * Inline Calendly booking calendar.
 * - Starts loading the moment the page mounts (the script is usually already
 *   preloaded in the background by Layout / "Book a Call" hover).
 * - Shows a branded loading state until Calendly reports the calendar is ready.
 * - Frame auto-resizes to Calendly's content (no inner scrollbar).
 */
const CalendlyEmbed = ({ visible = true, onReady }) => {
  const onReadyRef = useRef(onReady);
  useEffect(() => {
    onReadyRef.current = onReady;
  }, [onReady]);
  const ref = useRef(null);
  const [state, setState] = useState('loading'); // loading | ready | error

  // Safety net: if Calendly's "ready" message never arrives, reveal the frame anyway —
  // but only count time while the calendar is actually on screen.
  useEffect(() => {
    if (!visible || state !== 'loading') return undefined;
    const t = setTimeout(() => setState((s) => (s === 'loading' ? 'ready' : s)), 7000);
    return () => clearTimeout(t);
  }, [visible, state]);

  useEffect(() => {
    const el = ref.current;
    let cancelled = false;

    const onMessage = (e) => {
      if (e.origin === 'https://calendly.com' && e.data && e.data.event === 'calendly.event_type_viewed') {
        setState('ready');
        onReadyRef.current?.();
      }
    };
    window.addEventListener('message', onMessage);

    loadCalendly()
      .then((Calendly) => {
        if (cancelled || !el) return;
        el.innerHTML = '';
        Calendly.initInlineWidget({ url: `${CALENDLY_URL}?primary_color=106dff`, parentElement: el, resize: true });
      })
      .catch(() => !cancelled && setState('error'));

    return () => {
      cancelled = true;
      window.removeEventListener('message', onMessage);
    };
  }, []);

  return (
    <div>
      <div className="relative">
        <div ref={ref} className="relative min-h-[700px] min-w-[320px]" />
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center gap-3 bg-white text-center transition-opacity duration-500 ${
            state === 'ready' ? 'pointer-events-none opacity-0' : 'opacity-100'
          }`}
          aria-hidden={state === 'ready'}
        >
          {state === 'error' ? (
            <>
              <CalendarCheck size={32} className="text-az-blue" />
              <p className="font-jakarta font-bold text-az-ink">The calendar couldn&apos;t load here.</p>
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-azync px-5 py-3 text-sm font-semibold text-white"
              >
                Open the booking page <ArrowUpRight size={16} />
              </a>
            </>
          ) : (
            <>
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-azync text-white shadow-[0_10px_24px_-10px_rgba(16,109,255,0.8)]">
                <CalendarCheck size={22} />
              </span>
              <span className="relative h-1 w-32 overflow-hidden rounded-full bg-blue-100">
                <span className="demo-sweep absolute inset-y-0 left-0 w-1/3 rounded-full bg-azync" />
              </span>
              <p className="text-sm font-medium text-slate-500">Loading available times…</p>
            </>
          )}
        </div>
      </div>
      <p className="mt-4 text-center text-sm text-slate-500">
        Prefer a new tab?{' '}
        <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-az-blue underline-offset-4 hover:underline">
          Open the booking page
        </a>
      </p>
    </div>
  );
};

export default CalendlyEmbed;
