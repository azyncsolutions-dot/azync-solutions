import { Fragment } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, PenLine, Send, Check, X } from 'lucide-react';
import { DemoRoot, Words, AppIcon, CountUp } from './kit';
import { useDemo } from './useDemo';
import { cn } from '../../utils/cn';

const STAGES = [
  { label: 'Find', icon: Search, value: 96, unit: 'verified leads' },
  { label: 'Write', icon: PenLine, value: 96, unit: 'personal emails' },
  { label: 'Send', icon: Send, value: 11, unit: 'replies' },
];
const DURATIONS = [2800, 3400, 3400];

const LEADS = [
  { co: 'Summit Air HVAC', ok: true, c: 'bg-blue-500' },
  { co: 'Old Mill Heating', ok: false, c: 'bg-slate-400' },
  { co: 'Peak Comfort Air', ok: true, c: 'bg-indigo-500' },
  { co: 'Copper Pipe Pros', ok: true, c: 'bg-sky-500' },
];
const REPLIES = [1, 2, 2, 3, 3];

const FindView = () => (
  <div className="flex h-full flex-col justify-center gap-2">
    {LEADS.map((l, i) => (
      <div
        key={l.co}
        className={cn('demo-in flex items-center gap-3 rounded-xl px-3 py-2 ring-1', l.ok ? 'bg-white ring-az-line' : 'bg-slate-50 ring-slate-200')}
        style={{ animationDelay: `${i * 0.12}s` }}
      >
        <span className={cn('flex h-7 w-7 items-center justify-center rounded-lg text-[11px] font-bold text-white', l.c)}>{l.co[0]}</span>
        <span className={cn('flex-1 truncate text-[13px] font-semibold', l.ok ? 'text-az-ink' : 'text-slate-400 line-through')}>{l.co}</span>
        <span
          className={cn('demo-pop flex h-5 w-5 items-center justify-center rounded-full text-white', l.ok ? 'bg-emerald-500' : 'bg-slate-300')}
          style={{ animationDelay: `${0.5 + i * 0.25}s` }}
        >
          {l.ok ? <Check size={12} strokeWidth={3} /> : <X size={12} strokeWidth={3} />}
        </span>
      </div>
    ))}
  </div>
);

const WriteView = () => (
  <div className="flex h-full flex-col justify-center">
    <div className="demo-in rounded-2xl bg-white p-4 ring-1 ring-az-line">
      <div className="flex items-center gap-2.5 border-b border-az-line pb-2.5">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-500 text-[11px] font-bold text-white">M</span>
        <div className="min-w-0">
          <div className="text-[12.5px] font-semibold text-az-ink">Mike · Summit Air HVAC</div>
          <div className="text-[11px] text-slate-500">Your new Aurora location</div>
        </div>
      </div>
      <p className="mt-3 text-[13.5px] leading-relaxed text-slate-700">
        <Words
          stagger={0.05}
          delay={0.3}
          parts={[{ t: 'Hi Mike, congrats on opening your second location in' }, { t: 'Aurora', hl: true }, { t: '! Can we help you catch the extra calls?' }]}
        />
      </p>
    </div>
  </div>
);

const SendView = () => (
  <div className="flex h-full items-end justify-between gap-3 px-2 pb-1">
    {REPLIES.map((v, i) => (
      <div key={i} className="flex flex-1 flex-col items-center gap-2">
        <span className="flex h-24 w-full items-end justify-center">
          <span
            className="block w-full max-w-[34px] origin-bottom rounded-t-lg bg-azync"
            style={{ height: `${(v / 3) * 100}%`, animation: `demo-rise 0.8s ${0.1 + i * 0.12}s cubic-bezier(0.16,1,0.3,1) both` }}
          />
        </span>
        <span className="text-[10.5px] font-semibold text-slate-400">{['Mon', 'Tue', 'Wed', 'Thu', 'Fri'][i]}</span>
      </div>
    ))}
  </div>
);

const OutreachDemo = ({ debugStep }) => {
  const [rootRef, demo] = useDemo({ length: DURATIONS.length, durations: DURATIONS, hold: 3200, debugStep });
  const { step, run } = demo;

  return (
    <DemoRoot rootRef={rootRef} active={demo.active} label="AI outreach engine demo">
      <div className="flex h-full flex-col gap-3 p-4 sm:p-5">
        {/* Funnel */}
        <div className="flex items-stretch">
          {STAGES.map((s, i) => {
            const reached = step >= i;
            const current = step === i;
            return (
              <Fragment key={s.label}>
                <button
                  type="button"
                  onClick={() => demo.setStep(i)}
                  aria-pressed={current}
                  className={cn(
                    'demo-panel flex flex-1 cursor-pointer flex-col items-center gap-1.5 px-2 py-3 text-center transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-az-blue',
                    current ? 'ring-2 ring-az-blue/40' : 'hover:-translate-y-0.5',
                  )}
                >
                  <AppIcon icon={s.icon} size={34} muted={!reached} />
                  <span className="font-jakarta text-[20px] font-extrabold leading-none text-az-ink">
                    {reached ? <CountUp key={`${run}-${i}`} value={s.value} /> : '–'}
                  </span>
                  <span className="text-[10.5px] font-medium leading-tight text-slate-500">{s.unit}</span>
                </button>
                {i < STAGES.length - 1 && (
                  <span className="relative mx-1 flex w-5 shrink-0 items-center overflow-hidden sm:w-8" aria-hidden="true">
                    <span className="h-[2px] w-full rounded-full bg-az-line" />
                    {step > i &&
                      [0, 0.45].map((d) => (
                        <span key={d} className="demo-flowdot absolute left-0 h-1.5 w-1.5 rounded-full bg-az-blue" style={{ animationDelay: `${d}s` }} />
                      ))}
                  </span>
                )}
              </Fragment>
            );
          })}
        </div>

        {/* Detail */}
        <div className="demo-panel relative min-h-0 flex-1 overflow-hidden p-3.5">
          <div className="mb-2 flex items-center justify-between">
            <span className="demo-label">{['Finding & verifying', 'AI writes each email', 'Replies this week'][step] || 'Replies this week'}</span>
            <span className="flex gap-1">
              {STAGES.map((s, i) => (
                <span key={s.label} className={cn('h-1.5 rounded-full transition-all duration-300', step === i ? 'w-5 bg-az-blue' : 'w-1.5 bg-slate-200')} />
              ))}
            </span>
          </div>
          <div className="relative h-[calc(100%-24px)]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`${run}-${step}`}
                className="absolute inset-0"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              >
                {step === 0 && <FindView />}
                {step === 1 && <WriteView />}
                {step >= 2 && <SendView />}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </DemoRoot>
  );
};

export default OutreachDemo;
