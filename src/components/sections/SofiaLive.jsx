import { useEffect, useRef, useState } from 'react';
import { CalendarCheck, House, LoaderCircle, MessageCircle, UserRound } from 'lucide-react';
import Badge from '../ui/Badge';
import BookMeeting from '../ui/BookMeeting';
import { SOFIA, SOFIA_OPTIONS } from '../../data/sofia';
import { askSofia, preloadSofia, useSofiaStatus } from '../../utils/sofiaChat';
import { cn } from '../../utils/cn';

const OPTION_ICONS = [House, CalendarCheck, UserRound];

/** Placeholder shown while the live chat connects: the same shape as the chat, gently shimmering. */
const ChatSkeleton = ({ slow }) => (
  <div className="flex h-full flex-col">
    <div className="flex items-center gap-3 border-b border-az-line px-4 py-3.5">
      <img src="/sofia-avatar.svg" alt="" className="h-9 w-9 rounded-full" />
      <span className="flex-1">
        <span className="block text-[14px] font-semibold text-az-ink">Sofía</span>
        <span className="flex items-center gap-1.5 text-[12px] text-slate-500">
          <LoaderCircle size={12} className="demo-spin" /> {slow ? 'Still connecting…' : 'Connecting…'}
        </span>
      </span>
    </div>
    <div className="flex flex-1 flex-col justify-end gap-2.5 bg-slate-50/70 p-4">
      {['w-3/4', 'w-1/2', 'w-2/3'].map((w, i) => (
        <span key={w} className={cn('relative block h-10 overflow-hidden rounded-2xl bg-white ring-1 ring-az-line', w, i === 1 && 'self-end bg-blue-50')}>
          <span className="demo-sweep absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white to-transparent" />
        </span>
      ))}
      {slow && <p className="mt-2 text-center text-xs text-slate-500">This can take a moment on a slow connection.</p>}
    </div>
    <div className="border-t border-az-line p-3">
      <span className="block h-10 rounded-full bg-slate-50 ring-1 ring-az-line" />
    </div>
  </div>
);

/**
 * "Talk to Sofía now": the real Sofía (Botpress) embedded in the page. She loads only when
 * this section comes near the screen, so the rest of the site stays fast.
 */
const SofiaLive = () => {
  const status = useSofiaStatus();
  const frameRef = useRef(null);
  const [slow, setSlow] = useState(false);
  const [starting, setStarting] = useState(false);
  const ready = status === 'ready';

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          preloadSofia();
          io.disconnect();
        }
      },
      { rootMargin: '600px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (status !== 'loading') return undefined;
    const t = setTimeout(() => setSlow(true), 15000);
    return () => clearTimeout(t);
  }, [status]);

  const start = async () => {
    setStarting(true);
    try {
      await askSofia('Hi');
    } catch {
      /* the error state below explains what happened */
    } finally {
      setStarting(false);
    }
  };

  return (
    <section id="live" aria-labelledby="live-title" className="scroll-mt-24 overflow-hidden bg-white py-24">
      <div className="container mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_440px] lg:gap-16">
          <div>
            <Badge className="mb-4">
              <span className="relative mr-1.5 inline-flex h-2 w-2 align-middle">
                <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Live demo
            </Badge>
            <h2 id="live-title" className="mb-4 font-jakarta text-3xl font-bold text-brand-dark md:text-5xl">
              Talk to <span className="text-azync">Sofía</span> now
            </h2>
            <p className="mb-8 max-w-xl text-lg leading-relaxed text-brand-gray">
              This is the real Sofía, running live on this page. Say hi and she&apos;ll show you what she can do:
            </p>

            <ul className="mb-8 space-y-3">
              {SOFIA_OPTIONS.map((o, i) => {
                const Icon = OPTION_ICONS[i];
                return (
                  <li key={o.title} className="flex items-center gap-4 rounded-2xl bg-az-mist p-3.5 ring-1 ring-az-line">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-azync text-white shadow-[0_8px_20px_-10px_rgba(16,109,255,0.8)]">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-jakarta font-bold text-az-ink">{o.title}</span>
                      <span className="block text-sm text-slate-600">{o.desc}</span>
                    </span>
                  </li>
                );
              })}
            </ul>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={start}
                disabled={starting || status === 'error'}
                className="group inline-flex items-center gap-3 rounded-[12px] bg-azync py-2.5 pl-2.5 pr-5 text-[15px] font-semibold text-white shadow-[0_10px_28px_-10px_rgba(16,109,255,0.75)] transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-az-blue focus-visible:ring-offset-2 disabled:translate-y-0 disabled:opacity-70"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 ring-1 ring-white/30">
                  {starting ? <LoaderCircle size={15} className="demo-spin" /> : <MessageCircle size={15} />}
                </span>
                Say hi to start
              </button>
              <BookMeeting />
            </div>
            <p className="mt-5 text-sm text-slate-500">A demo with sample listings. Please don&apos;t share personal details in the chat.</p>
          </div>

          <div ref={frameRef} className="relative mx-auto w-full max-w-[440px]">
            <div aria-hidden="true" className="absolute -inset-8 -z-10 rounded-full bg-[radial-gradient(closest-side,rgba(16,109,255,0.18),transparent)]" />
            <div className="rounded-[30px] bg-white p-1.5 shadow-[0_40px_100px_-40px_rgba(16,64,180,0.5)] ring-1 ring-az-line">
              <div className="relative h-[600px] overflow-hidden rounded-[24px] bg-white md:h-[640px]" role="region" aria-label="Live chat with Sofía">
                {/* Botpress mounts the live chat inside this element. */}
                <div id={SOFIA.chatId} className="absolute inset-0" />
                <div
                  className={cn(
                    'absolute inset-0 bg-white transition-opacity duration-500',
                    ready ? 'pointer-events-none opacity-0' : 'opacity-100',
                  )}
                  aria-hidden={ready}
                >
                  {status === 'error' ? (
                    <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
                      <img src="/sofia-avatar.svg" alt="" className="h-14 w-14 rounded-full" />
                      <p className="font-jakarta text-lg font-bold text-az-ink">The live chat couldn&apos;t load here</p>
                      <p className="text-sm text-slate-500">A browser extension or network setting may be blocking it. Book a meeting and we&apos;ll show you Sofía live.</p>
                      <BookMeeting />
                    </div>
                  ) : (
                    <ChatSkeleton slow={slow} />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SofiaLive;
