import { useRef, useState } from 'react';
import { PhoneCall, RotateCcw, Store } from 'lucide-react';
import Badge from '../ui/Badge';
import TalkToRiley from '../ui/TalkToRiley';
import BookMeeting from '../ui/BookMeeting';
import VoiceDemo from '../demos/VoiceDemo';
import { BUSINESS_NAME_MAX, DEFAULT_TRADE, TRADES, getTrade } from '../../data/rileyTrades';
import { resetBusinessProfile, setBusinessProfile, useBusinessProfile } from '../../utils/businessProfile';
import { useMediaQuery, usePrefersReducedMotion } from '../../hooks/useMediaQuery';
import { cn } from '../../utils/cn';

/**
 * "See Riley answer as your business": the visitor types their business name and picks
 * a trade, and the call demo replays with Riley greeting callers as that business.
 * The choice is remembered for this tab, so Riley demos elsewhere on the site use it too.
 */
const RileyPreview = () => {
  const wide = useMediaQuery('(min-width: 768px)');
  const reduced = usePrefersReducedMotion();
  const { name, trade } = useBusinessProfile();
  const [draft, setDraft] = useState(name);
  const demoRef = useRef(null);
  const current = getTrade(trade);
  const personalized = Boolean(name) || trade !== DEFAULT_TRADE;

  const showDemo = () => demoRef.current?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'nearest' });

  const onSubmit = (e) => {
    e.preventDefault();
    setBusinessProfile({ name: draft });
    if (!wide) e.currentTarget.querySelector('input')?.blur(); // close the phone keyboard
    showDemo();
  };

  // Picking a trade also applies whatever name is typed, so nothing is lost.
  const pickTrade = (id) => setBusinessProfile({ trade: id, name: draft });

  const reset = () => {
    resetBusinessProfile();
    setDraft('');
  };

  return (
    <section id="preview" className="scroll-mt-24 bg-brand-light pb-24" aria-labelledby="riley-demo-title">
      <div className="container mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <Badge className="mb-4">Try it with your business</Badge>
          <h2 id="riley-demo-title" className="mb-4 font-jakarta text-3xl font-bold text-brand-dark md:text-5xl">
            See Riley answer as <span className="text-azync">your business</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-brand-gray">
            Type your business name and pick your trade. Riley greets your callers by name and works three typical calls.
          </p>
        </div>

        <form
          onSubmit={onSubmit}
          className="mb-5 rounded-[24px] bg-white p-4 shadow-[0_24px_60px_-34px_rgba(16,64,180,0.45)] ring-1 ring-az-line sm:p-5"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <label className="flex-1">
              <span className="mb-1.5 block text-xs font-bold uppercase tracking-[0.14em] text-slate-500">Your business name</span>
              <span className="relative block">
                <Store size={18} aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-az-blue" />
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  maxLength={BUSINESS_NAME_MAX}
                  placeholder={current.sample}
                  autoComplete="organization"
                  enterKeyHint="go"
                  className="w-full rounded-xl bg-az-mist py-3 pl-11 pr-4 text-[15px] font-medium text-az-ink outline-none ring-1 ring-az-line transition-shadow placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-az-blue"
                />
              </span>
            </label>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-azync px-6 py-3 text-[15px] font-semibold text-white shadow-[0_12px_30px_-12px_rgba(16,109,255,0.8)] transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-az-blue focus-visible:ring-offset-2"
            >
              <PhoneCall size={16} aria-hidden="true" /> Preview my calls
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2" role="group" aria-label="Your trade">
            <span className="mr-1 text-xs font-bold uppercase tracking-[0.14em] text-slate-500">Trade</span>
            {TRADES.map((t) => {
              const on = t.id === trade;
              return (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => pickTrade(t.id)}
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-semibold ring-1 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-az-blue focus-visible:ring-offset-2',
                    on
                      ? 'bg-azync text-white ring-transparent shadow-[0_8px_20px_-10px_rgba(16,109,255,0.9)]'
                      : 'bg-white text-slate-600 ring-az-line hover:text-az-blue hover:ring-az-blue/40',
                  )}
                >
                  <t.icon size={15} aria-hidden="true" />
                  {t.label}
                </button>
              );
            })}
          </div>
        </form>

        <div ref={demoRef} className="scroll-mt-28 overflow-hidden rounded-[28px] bg-white p-1.5 shadow-[0_40px_100px_-40px_rgba(16,64,180,0.45)] ring-1 ring-az-line">
          <div className="h-[440px] overflow-hidden rounded-[22px]">
            <VoiceDemo wide={wide} />
          </div>
        </div>

        <p className="mt-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-sm text-slate-500">
          {personalized ? (
            <>
              <span>
                Showing sample calls for <span className="font-semibold text-az-ink">{name || current.sample}</span>.
              </span>
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-1 rounded font-semibold text-az-blue hover:text-az-violet focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-az-blue"
              >
                <RotateCcw size={13} aria-hidden="true" /> Reset
              </button>
            </>
          ) : (
            <span>A scripted preview with sample callers. For a real conversation, talk to Riley live.</span>
          )}
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <TalkToRiley>Talk to Riley yourself</TalkToRiley>
          <BookMeeting />
        </div>
      </div>
    </section>
  );
};

export default RileyPreview;
