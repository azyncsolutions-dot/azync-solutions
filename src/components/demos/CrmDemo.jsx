import { useEffect, useId, useRef, useState } from 'react';
import { motion, LayoutGroup } from 'framer-motion';
import { Zap, Plus, RotateCcw, TrendingUp } from 'lucide-react';
import { DemoRoot, CountUp } from './kit';
import { useDemo } from './useDemo';
import { cn } from '../../utils/cn';

const COLS = [
  { id: 'new', label: 'New', dot: 'bg-sky-400' },
  { id: 'contacted', label: 'Contacted', dot: 'bg-az-blue' },
  { id: 'qualified', label: 'Qualified', dot: 'bg-az-violet' },
  { id: 'booked', label: 'Booked', dot: 'bg-emerald-500' },
];
const NEXT = { new: 'contacted', contacted: 'qualified', qualified: 'booked' };
const AVATAR = ['bg-blue-500', 'bg-indigo-500', 'bg-sky-500', 'bg-violet-500', 'bg-cyan-600', 'bg-blue-700'];

const CARDS = {
  E: { name: 'Emma D.', value: 7400 },
  D: { name: 'Daniel O.', value: 8900 },
  P: { name: 'Priya S.', value: 299 },
  S: { name: 'Sarah M.', value: 450 },
  L: { name: 'Lena K.', value: 189 },
};
const START = { D: 'new', P: 'contacted', S: 'qualified', L: 'booked' };
// step → moves the automation makes at that step
const SCRIPT = [{}, { E: 'new' }, { E: 'contacted' }, { E: 'qualified' }, { E: 'booked' }, { D: 'contacted' }, { S: 'booked' }];
const DURATIONS = [900, 1400, 1400, 1400, 1600, 1400, 2600];
const NEW_LEADS = [
  { name: 'Chris P.', value: 320 },
  { name: 'Ava R.', value: 650 },
  { name: 'Noah T.', value: 4200 },
];

const initials = (n) =>
  n
    .split(' ')
    .map((p) => p[0])
    .join('');
const colorFor = (id) => AVATAR[id.charCodeAt(id.length - 1) % AVATAR.length];

const CrmDemo = ({ wide = false, debugStep }) => {
  const [manual, setManual] = useState(null); // null = automation playing; object = visitor-driven board
  const timers = useRef([]);
  const addCount = useRef(0);
  const group = useId();
  const [rootRef, demo] = useDemo({ length: DURATIONS.length, durations: DURATIONS, paused: !!manual, debugStep });
  const { step } = demo;

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const scripted = () => {
    const board = Object.entries(START).map(([id, stage]) => ({ id, ...CARDS[id], stage, at: 0, fresh: false }));
    SCRIPT.slice(0, step + 1).forEach((moves, s) => {
      Object.entries(moves).forEach(([id, stage]) => {
        const c = board.find((x) => x.id === id);
        if (c) Object.assign(c, { stage, at: s, fresh: s === step });
        else board.push({ id, ...CARDS[id], stage, at: s, fresh: s === step });
      });
    });
    return board;
  };
  const board = manual ? manual.cards : scripted();
  const snapshot = () => ({ cards: scripted().map((c) => ({ ...c, fresh: false })), tick: 100 });

  const advance = (id) =>
    setManual((prev) => {
      const base = prev || snapshot();
      const tick = base.tick + 1;
      return {
        tick,
        cards: base.cards.map((c) => (c.id === id && NEXT[c.stage] ? { ...c, stage: NEXT[c.stage], at: tick, fresh: true } : { ...c, fresh: false })),
      };
    });

  const addLead = () => {
    const n = addCount.current++;
    const id = `N${n}`;
    const lead = NEW_LEADS[n % NEW_LEADS.length];
    setManual((prev) => {
      const base = prev || snapshot();
      const tick = base.tick + 1;
      return { tick, cards: [...base.cards.map((c) => ({ ...c, fresh: false })), { id, ...lead, stage: 'new', at: tick, fresh: true }] };
    });
    // the automation then moves the new lead along on its own
    [1300, 2600, 3900].forEach((ms) => timers.current.push(setTimeout(() => advance(id), ms)));
  };

  const reset = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    addCount.current = 0;
    setManual(null);
    demo.restart();
  };

  const booked = board.filter((c) => c.stage === 'booked').reduce((n, c) => n + c.value, 0);
  const cap = wide ? 4 : 2;

  return (
    <DemoRoot rootRef={rootRef} active={demo.active} label="Self-driving CRM pipeline demo">
      <div className="flex h-full flex-col gap-3 p-4 sm:p-5">
        <div className="flex items-end justify-between gap-2">
          <div>
            <div className="demo-label">Booked revenue</div>
            <div className="flex items-center gap-2">
              <span className="font-jakarta text-[24px] font-extrabold leading-tight text-az-ink">
                <CountUp value={booked} format={(v) => `$${Math.round(v).toLocaleString('en-US')}`} />
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-600 ring-1 ring-emerald-200">
                <TrendingUp size={11} /> Auto
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {manual && (
              <button
                type="button"
                onClick={reset}
                aria-label="Reset pipeline"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white text-slate-500 ring-1 ring-az-line transition-colors hover:text-az-ink"
              >
                <RotateCcw size={13} />
              </button>
            )}
            <button
              type="button"
              onClick={addLead}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-azync px-3.5 py-2 text-[12px] font-semibold text-white shadow-[0_8px_18px_-8px_rgba(16,109,255,0.8)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-az-blue focus-visible:ring-offset-2"
            >
              <Plus size={13} /> Add a lead
            </button>
          </div>
        </div>

        <LayoutGroup id={group}>
          <div className={cn('grid min-h-0 flex-1 gap-2.5', wide ? 'grid-cols-4' : 'grid-cols-2 grid-rows-2')}>
            {COLS.map((col) => {
              const cards = board.filter((c) => c.stage === col.id).sort((a, b) => b.at - a.at);
              const extra = cards.length - cap;
              return (
                <div key={col.id} className="flex min-h-0 flex-col gap-2 overflow-hidden rounded-2xl bg-slate-50/80 p-2 ring-1 ring-az-line">
                  <div className="flex items-center justify-between px-1 pt-0.5">
                    <span className="flex items-center gap-1.5 text-[12px] font-bold text-az-ink">
                      <span className={cn('h-2 w-2 rounded-full', col.dot)} /> {col.label}
                    </span>
                    <span className="rounded-full bg-white px-1.5 text-[11px] font-bold text-slate-500 ring-1 ring-az-line">{cards.length}</span>
                  </div>
                  {cards.slice(0, cap).map((c) => (
                    <motion.button
                      type="button"
                      layoutId={`${group}-${c.id}`}
                      key={c.id}
                      onClick={() => advance(c.id)}
                      disabled={!NEXT[c.stage]}
                      title={NEXT[c.stage] ? 'Click to let the AI move this lead forward' : undefined}
                      transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                      className={cn(
                        'relative flex w-full shrink-0 items-center gap-2 rounded-xl bg-white px-2.5 py-2 text-left ring-1 transition-shadow duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-az-blue',
                        NEXT[c.stage] ? 'cursor-pointer hover:ring-az-blue/40' : 'cursor-default',
                        c.fresh ? (c.stage === 'booked' ? 'ring-emerald-300 shadow-[0_10px_24px_-10px_rgba(16,185,129,0.6)]' : 'ring-az-blue/50 shadow-[0_10px_24px_-10px_rgba(16,109,255,0.6)]') : 'ring-az-line shadow-[0_2px_6px_-3px_rgba(16,24,40,0.12)]',
                      )}
                    >
                      <span className={cn('flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white', colorFor(c.id))}>{initials(c.name)}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[12px] font-semibold text-az-ink">{c.name}</span>
                        <span className={cn('block text-[11px] font-semibold tabular-nums', c.stage === 'booked' ? 'text-emerald-600' : 'text-slate-500')}>
                          ${c.value.toLocaleString('en-US')}
                        </span>
                      </span>
                      {c.fresh && wide && (
                        <span className={cn('demo-pop flex h-5 w-5 items-center justify-center rounded-full text-white', c.stage === 'booked' ? 'bg-emerald-500' : 'bg-azync')}>
                          <Zap size={11} />
                        </span>
                      )}
                    </motion.button>
                  ))}
                  {extra > 0 && <span className="px-1 text-[11px] font-semibold text-slate-400">+{extra} more</span>}
                </div>
              );
            })}
          </div>
        </LayoutGroup>
      </div>
    </DemoRoot>
  );
};

export default CrmDemo;
