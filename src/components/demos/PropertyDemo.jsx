import { useId, useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarCheck, ChevronLeft, ChevronRight, House, MessageCircle, Play, RotateCcw, Send, UserRound, Heart, BellRing } from 'lucide-react';
import { DemoRoot, Words, CheckBadge, TypingDots, LiveDot, Steps } from './kit';
import { useDemo } from './useDemo';
import { SOFIA_LISTINGS, SOFIA_SCRIPT } from '../../data/sofia';
import { cn } from '../../utils/cn';

/*
 * Sofía, the AI real estate assistant: a scripted chat that follows the live bot's flows.
 * Three paths, picked from Sofía's quick replies:
 *   props: view properties → carousel → "I'm interested" → pick a time → viewing booked
 *   visit: book a viewing straight away
 *   agent: hand the visitor to the agent
 * Each path is a list of beats; the demo shows one beat per step.
 */
const FLOWS = {
  props: ['typing', 'greet', 'ask', 'typing', 'listing', 'listing2', 'interested', 'typing', 'when', 'slot', 'typing', 'booked'],
  visit: ['typing', 'greet', 'ask', 'typing', 'when', 'slot', 'typing', 'booked'],
  agent: ['typing', 'greet', 'ask', 'typing', 'handoff'],
};
const BEAT_MS = { typing: 850, greet: 2700, ask: 900, listing: 2600, listing2: 2400, interested: 900, when: 2600, slot: 900, booked: 3800, handoff: 3800 };
const DURATIONS = Object.fromEntries(Object.entries(FLOWS).map(([k, beats]) => [k, beats.map((b) => BEAT_MS[b])]));

/* ── Listing "photos": small SVG scenes (crisp at any size, nothing to download) ── */
const ListingArt = ({ kind }) => {
  const id = useId().replace(/:/g, '');
  const sky = kind === 'tower' ? ['#C7D2FE', '#EEF2FF'] : ['#BFDBFE', '#F0F7FF'];
  return (
    <svg viewBox="0 0 240 120" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id={`sky${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={sky[0]} />
          <stop offset="1" stopColor={sky[1]} />
        </linearGradient>
      </defs>
      <rect width="240" height="120" fill={`url(#sky${id})`} />
      <circle cx="204" cy="24" r="11" fill="#FDE68A" />
      {kind === 'villa' && (
        <>
          <rect y="98" width="240" height="22" fill="#86EFAC" />
          <rect x="66" y="58" width="112" height="42" rx="2" fill="#fff" />
          <rect x="150" y="44" width="40" height="56" rx="2" fill="#F8FAFC" />
          <path d="M58 60 120 30l64 30z" fill="#334155" />
          <path d="M144 46h52l-6-8h-40z" fill="#475569" />
          <rect x="112" y="76" width="16" height="24" rx="1" fill="#1E293B" />
          <rect x="78" y="68" width="24" height="16" rx="1" fill="#93C5FD" />
          <rect x="158" y="56" width="24" height="14" rx="1" fill="#93C5FD" />
          <rect x="158" y="76" width="24" height="14" rx="1" fill="#93C5FD" />
          <rect x="76" y="100" width="92" height="5" rx="2" fill="#38BDF8" opacity="0.7" />
          <path d="M30 100c2-18 3-31 6-44" stroke="#92400E" strokeWidth="3" fill="none" />
          <path d="M36 56c-9-6-17-4-23 2m23-2c6-10 15-10 21-6m-21 6c-4-10-10-14-16-14m16 14c10-2 16 2 18 8" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" fill="none" />
        </>
      )}
      {kind === 'tower' && (
        <>
          <rect x="18" y="56" width="40" height="64" fill="#CBD5E1" />
          <rect x="184" y="48" width="44" height="72" fill="#CBD5E1" />
          <rect x="80" y="20" width="76" height="100" rx="2" fill="#fff" />
          <rect x="80" y="20" width="76" height="8" fill="#334155" />
          {Array.from({ length: 5 }).map((_, r) =>
            Array.from({ length: 4 }).map((__, c) => <rect key={`${r}-${c}`} x={88 + c * 17} y={34 + r * 16} width="11" height="10" rx="1" fill={(r + c) % 3 === 0 ? '#FDE68A' : '#93C5FD'} />),
          )}
          <rect x="110" y="108" width="16" height="12" fill="#1E293B" />
          {[26, 40].map((x) => [64, 80, 96].map((y) => <rect key={`${x}-${y}`} x={x} y={y} width="8" height="8" fill="#E2E8F0" />))}
          {[192, 210].map((x) => [58, 74, 90].map((y) => <rect key={`${x}-${y}`} x={x} y={y} width="9" height="9" fill="#E2E8F0" />))}
        </>
      )}
      {kind === 'cottage' && (
        <>
          <rect y="100" width="240" height="20" fill="#BBF7D0" />
          <rect x="86" y="64" width="72" height="38" rx="2" fill="#fff" />
          <path d="M78 66 122 38l44 28z" fill="#64748B" />
          <rect x="114" y="78" width="14" height="24" rx="1" fill="#334155" />
          <rect x="94" y="74" width="14" height="12" rx="1" fill="#93C5FD" />
          <rect x="136" y="74" width="14" height="12" rx="1" fill="#93C5FD" />
          <circle cx="46" cy="84" r="16" fill="#4ADE80" />
          <rect x="44" y="92" width="4" height="10" fill="#92400E" />
        </>
      )}
    </svg>
  );
};

const Avatar = ({ size = 34 }) => (
  <span className="flex shrink-0 items-center justify-center rounded-full bg-azync text-white shadow-[0_8px_18px_-8px_rgba(16,109,255,0.8)]" style={{ width: size, height: size }}>
    <House size={size * 0.46} />
  </span>
);

const Row = ({ from, children }) => (
  <motion.div layout="position" transition={{ type: 'spring', stiffness: 320, damping: 32 }} className={cn('flex shrink-0 items-end gap-2', from === 'you' ? 'justify-end' : 'justify-start')}>
    {from === 'ai' && <Avatar size={24} />}
    {children}
  </motion.div>
);

const Bubble = ({ from, children, className }) => (
  <div
    className={cn(
      'demo-in max-w-[84%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-snug',
      from === 'you' ? 'rounded-br-md bg-azync text-white shadow-[0_8px_20px_-10px_rgba(16,109,255,0.9)]' : 'rounded-bl-md bg-white text-az-ink ring-1 ring-az-line',
      className,
    )}
  >
    {children}
  </div>
);

const Chip = ({ children, onClick, on, off, className }) => (
  <button
    type="button"
    onClick={onClick}
    disabled={off || !onClick}
    className={cn(
      'demo-pop whitespace-nowrap rounded-full px-3 py-1.5 text-[11.5px] font-semibold ring-1 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-az-blue',
      on ? 'bg-azync text-white ring-transparent' : off ? 'cursor-default text-slate-300 ring-slate-200' : 'cursor-pointer bg-blue-50 text-az-blue ring-blue-200 hover:-translate-y-0.5 hover:bg-blue-100',
      className,
    )}
  >
    {children}
  </button>
);

/* Property carousel card, like the live bot's. */
const Carousel = ({ t, index, onIndex, onInterested, interestedOn, interestedOff }) => (
  <div className="demo-in w-[88%] max-w-[300px] overflow-hidden rounded-2xl bg-white ring-1 ring-az-line shadow-[0_14px_30px_-18px_rgba(16,64,180,0.55)]">
    <div className="relative h-[104px] overflow-hidden">
      <div className="flex h-full w-[300%] transition-transform duration-500 ease-out" style={{ transform: `translateX(-${(index * 100) / 3}%)` }}>
        {SOFIA_LISTINGS.map((l) => (
          <div key={l.id} className="h-full w-1/3">
            <ListingArt kind={l.art} />
          </div>
        ))}
      </div>
      {['prev', 'next'].map((dir) => (
        <button
          key={dir}
          type="button"
          aria-label={dir === 'prev' ? 'Previous property' : 'Next property'}
          onClick={() => onIndex((index + (dir === 'prev' ? 2 : 1)) % 3)}
          className={cn(
            'absolute top-1/2 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/85 text-az-ink shadow-sm transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-az-blue',
            dir === 'prev' ? 'left-2' : 'right-2',
          )}
        >
          {dir === 'prev' ? <ChevronLeft size={15} /> : <ChevronRight size={15} />}
        </button>
      ))}
      <span className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1">
        {SOFIA_LISTINGS.map((l, i) => (
          <span key={l.id} className={cn('h-1.5 rounded-full bg-white transition-all duration-300', i === index ? 'w-4' : 'w-1.5 opacity-60')} />
        ))}
      </span>
    </div>
    <div className="px-3.5 pb-3 pt-2.5 text-center">
      <div className="truncate text-[13px] font-bold text-az-ink">{SOFIA_LISTINGS[index].title}</div>
      <div className="text-[11.5px] text-slate-500">{SOFIA_LISTINGS[index].meta}</div>
      <div className="mt-2.5 flex justify-center gap-1.5">
        <Chip className="inline-flex items-center gap-1" off={false}>
          <Play size={10} className="fill-current" /> {t.tour}
        </Chip>
        <Chip onClick={onInterested} on={interestedOn} off={interestedOff} className="inline-flex items-center gap-1">
          <Heart size={10} className={interestedOn ? 'fill-current' : ''} /> {t.interested}
        </Chip>
      </div>
    </div>
  </div>
);

const Field = ({ label, value }) => (
  <div className="flex items-center justify-between gap-3 border-t border-az-line py-2.5 text-[12.5px] first:border-t-0">
    <span className="text-slate-500">{label}</span>
    {value ? (
      <span key={value} className="demo-in truncate font-semibold text-az-ink">
        {value}
      </span>
    ) : (
      <span className="h-2.5 w-24 rounded bg-slate-100" />
    )}
  </div>
);

/* Agent's side (wide layout): the lead fills in as the chat goes. */
const AgentPanel = ({ branch, has, listing, slot, t }) => {
  const booked = has('booked');
  const handed = has('handoff');
  const matched = has('listing') || has('when');
  const status = handed ? 'Wants the agent' : booked ? 'Viewing booked' : has('interested') ? 'Interested' : has('ask') ? 'Browsing' : 'New chat';
  const tone = handed || booked ? 'bg-emerald-50 text-emerald-700 ring-emerald-200' : 'bg-blue-50 text-az-blue ring-blue-200';
  const track =
    branch === 'agent'
      ? [
          { label: 'Answered', icon: MessageCircle },
          { label: 'Request', icon: UserRound },
          { label: 'Handed off', icon: BellRing },
        ]
      : [
          { label: 'Answered', icon: MessageCircle },
          { label: 'Matched', icon: House },
          { label: 'Booked', icon: CalendarCheck },
        ];
  const done = handed || booked ? 3 : matched || (branch === 'agent' && has('ask')) ? 2 : has('greet') ? 1 : 0;
  return (
    <div className="flex min-h-0 flex-col gap-3">
      <div className="demo-panel p-4">
        <div className="mb-2 flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-500">
            <UserRound size={18} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[13.5px] font-bold text-az-ink">Website visitor</span>
            <span className="flex items-center gap-1.5 text-[11.5px] text-slate-500">
              <LiveDot /> Chatting with Sofía
            </span>
          </span>
          <span key={status} className={cn('demo-pop rounded-full px-2.5 py-1 text-[11px] font-bold ring-1', tone)}>
            {status}
          </span>
        </div>
        <Field label="Looking at" value={has('listing') ? SOFIA_LISTINGS[listing].title : null} />
        <Field label="Viewing" value={booked ? t.slots[slot] : null} />
        <Field label="Source" value="Website chat" />
      </div>
      <div className="demo-panel px-5 py-3">
        <Steps steps={track} done={done} />
      </div>
      <div className={cn('demo-panel flex items-center gap-3 p-3 transition-opacity duration-500', handed || booked ? 'opacity-100' : 'opacity-50')}>
        {handed || booked ? (
          <>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500 text-white">
              <Send size={16} />
            </span>
            <span key={`${branch}-${slot}`} className="demo-in min-w-0 flex-1">
              <span className="block text-[13px] font-bold text-az-ink">Agent notified</span>
              <span className="block truncate text-[11.5px] text-slate-500">
                {handed ? 'Visitor wants to talk to you' : `Viewing request · ${t.slots[slot]}`}
              </span>
            </span>
            <CheckBadge size={22} />
          </>
        ) : (
          <>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-slate-300 ring-1 ring-az-line">
              <BellRing size={16} />
            </span>
            <span className="flex-1 space-y-1.5">
              <span className="relative block h-2.5 w-32 overflow-hidden rounded bg-slate-100">
                <span className="demo-sweep absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white to-transparent" />
              </span>
              <span className="block h-2 w-20 rounded bg-slate-100" />
            </span>
          </>
        )}
      </div>
    </div>
  );
};

const PropertyDemo = ({ wide = false, debugStep }) => {
  const [branch, setBranch] = useState('props');
  const [slot, setSlot] = useState(null);
  const [slide, setSlide] = useState(null);
  const beats = FLOWS[branch];
  const [rootRef, demo] = useDemo({
    length: beats.length,
    durations: DURATIONS[branch],
    hold: 2800,
    onCycle: () => {
      setBranch('props');
      setSlot(null);
      setSlide(null);
    },
    debugStep,
  });
  const { step, run, setStep } = demo;
  const t = SOFIA_SCRIPT;
  const at = (b) => beats.indexOf(b);
  const has = (b) => at(b) >= 0 && step >= at(b);
  const s = slot || 'sat';
  const listing = slide ?? (has('listing2') ? 1 : 0);

  const pick = (b) => {
    if (step !== at('greet')) return;
    setBranch(b);
    setStep(2);
  };
  const interested = () => {
    if (has('interested')) return;
    setStep(at('interested'));
  };
  const choose = (id) => {
    setSlot(id);
    setStep(at('slot'));
  };
  const restart = () => {
    setBranch('props');
    setSlot(null);
    setSlide(null);
    demo.restart();
  };

  const k = (i) => `${run}-${branch}-${i}`;
  const rows = beats.slice(0, step + 1).map((beat, i) => {
    if (beat === 'typing') {
      return i === step ? (
        <Row from="ai" key={k(i)}>
          <Bubble from="ai">
            <TypingDots />
          </Bubble>
        </Row>
      ) : null;
    }
    if (beat === 'greet') {
      return (
        <Row from="ai" key={k(i)}>
          <div className="flex max-w-[88%] flex-col items-start gap-1.5">
            <Bubble from="ai" className="max-w-full">
              <Words text={t.greet} stagger={0.035} />
            </Bubble>
            <Bubble from="ai" className="max-w-full">
              {t.pick}
            </Bubble>
            <div className="flex flex-wrap gap-1.5">
              {['props', 'agent', 'visit'].map((b) => (
                <Chip key={b} onClick={step === i ? () => pick(b) : undefined} on={step > i && branch === b} off={step > i && branch !== b}>
                  {t.chips[b]}
                </Chip>
              ))}
            </div>
          </div>
        </Row>
      );
    }
    if (beat === 'ask') {
      return (
        <Row from="you" key={k(i)}>
          <Bubble from="you">{t.chips[branch]}</Bubble>
        </Row>
      );
    }
    if (beat === 'listing') {
      return (
        <Row from="ai" key={k(i)}>
          <Carousel t={t} index={listing} onIndex={setSlide} onInterested={interested} interestedOn={has('interested')} interestedOff={false} />
        </Row>
      );
    }
    if (beat === 'interested') {
      return (
        <Row from="you" key={k(i)}>
          <Bubble from="you">
            {t.interested} · {SOFIA_LISTINGS[listing].title}
          </Bubble>
        </Row>
      );
    }
    if (beat === 'when') {
      return (
        <Row from="ai" key={k(i)}>
          <div className="flex max-w-[88%] flex-col items-start gap-1.5">
            <Bubble from="ai" className="max-w-full">
              <Words text={t.when} stagger={0.045} />
            </Bubble>
            <div className="flex gap-1.5">
              {['sat', 'mon'].map((id) => (
                <Chip key={id} onClick={step === i ? () => choose(id) : undefined} on={step > i && s === id} off={step > i && s !== id}>
                  {t.slots[id]}
                </Chip>
              ))}
            </div>
          </div>
        </Row>
      );
    }
    if (beat === 'slot') {
      return (
        <Row from="you" key={k(i)}>
          <Bubble from="you">{t.slots[s]}</Bubble>
        </Row>
      );
    }
    if (beat === 'booked') {
      return (
        <Row from="ai" key={k(i)}>
          <div className="demo-in flex w-[84%] items-center gap-3 rounded-2xl bg-white p-3 ring-1 ring-emerald-200 shadow-[0_10px_24px_-14px_rgba(16,185,129,0.6)]">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500 text-white">
              <CalendarCheck size={18} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[13px] font-bold text-az-ink">
                {t.booked} · {t.slots[s]}
              </span>
              <span className="block text-[11.5px] leading-snug text-slate-500">{t.bookedNote}</span>
            </span>
            <CheckBadge size={22} />
          </div>
        </Row>
      );
    }
    if (beat === 'handoff') {
      return (
        <Row from="ai" key={k(i)}>
          <Bubble from="ai">
            <Words text={t.handoff} stagger={0.04} />
          </Bubble>
        </Row>
      );
    }
    return null;
  });

  const waiting = step === at('greet') || step === at('when');

  const chat = (
    <div className={cn('flex min-h-0 flex-1 flex-col overflow-hidden rounded-3xl bg-white shadow-[0_24px_50px_-24px_rgba(16,64,180,0.4)] ring-1 ring-az-line', !wide && 'mx-auto w-full max-w-[460px]')}>
      <div className="flex items-center gap-2.5 border-b border-az-line px-3.5 py-2.5">
        <Avatar />
        <span className="min-w-0 flex-1">
          <span className="block font-jakarta text-[14px] font-extrabold text-az-ink">Sofía</span>
          <span className="flex items-center gap-1.5 truncate text-[11px] text-slate-500">
            <LiveDot /> {t.role}
          </span>
        </span>
        <button
          type="button"
          onClick={restart}
          aria-label="Restart chat"
          className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-slate-400 ring-1 ring-az-line transition-colors hover:text-az-ink"
        >
          <RotateCcw size={13} />
        </button>
      </div>

      <div className="flex min-h-0 flex-1 flex-col justify-end gap-2 overflow-hidden bg-slate-50/70 px-3 py-3">{rows}</div>

      <div className="flex items-center gap-2 border-t border-az-line px-3 py-2.5">
        <span className={cn('flex h-9 flex-1 items-center truncate rounded-full bg-slate-50 px-4 text-[12.5px] ring-1 ring-az-line', waiting ? 'text-az-blue' : 'text-slate-400')}>
          {waiting ? t.hint : t.composer}
        </span>
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-azync text-white">
          <Send size={14} />
        </span>
      </div>
    </div>
  );

  return (
    <DemoRoot rootRef={rootRef} active={demo.active} label="Sofía AI real estate assistant demo">
      <div className="flex h-full flex-col p-4 sm:p-5">
        {wide ? (
          <div className="grid min-h-0 flex-1 grid-cols-[minmax(0,400px)_minmax(0,1fr)] gap-4">
            {chat}
            <AgentPanel branch={branch} has={has} listing={listing} slot={s} t={t} />
          </div>
        ) : (
          chat
        )}
      </div>
    </DemoRoot>
  );
};

export default PropertyDemo;
