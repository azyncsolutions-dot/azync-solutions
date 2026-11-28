import { useEffect, useRef, useState } from 'react';
import { CalendarCheck, ArrowUpRight } from 'lucide-react';
import { CALENDLY_URL } from '../../data/site';

const SCRIPT_SRC = 'https://assets.calendly.com/assets/external/widget.js';
let loader = null;

/** Loads Calendly's widget script once, on demand. */
const loadCalendly = () => {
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

/**
 * Inline Calendly booking calendar.
 * The third-party script only loads when the visitor scrolls near the calendar,
 * so it never slows down the initial page load.
 */
const CalendlyEmbed = () => {
  const ref = useRef(null);
  const [state, setState] = useState('idle'); // idle | ready | error

  useEffect(() => {
    const el = ref.current;
    let cancelled = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        loadCalendly()
          .then((Calendly) => {
            if (cancelled || !el) return;
            el.innerHTML = '';
            // resize: Calendly reports its content height, so the frame grows to fit (no inner scrollbar)
            Calendly.initInlineWidget({ url: `${CALENDLY_URL}?primary_color=106dff`, parentElement: el, resize: true });
            setState('ready');
          })
          .catch(() => !cancelled && setState('error'));
      },
      { rootMargin: '400px 0px' },
    );
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
    };
  }, []);

  return (
    <div>
      <div className="relative">
        {state !== 'ready' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center">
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
                <span className="h-8 w-8 animate-spin rounded-full border-[3px] border-blue-100 border-t-az-blue" />
                <p className="text-sm font-medium text-slate-500">Loading available times…</p>
              </>
            )}
          </div>
        )}
        <div ref={ref} className="relative min-h-[700px] min-w-[320px]" />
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
