import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Phone, PhoneMissed } from 'lucide-react';
import { CountUp } from '../demos/kit';
import BookMeeting from '../ui/BookMeeting';
import { cn } from '../../utils/cn';

const WEEKS_PER_MONTH = 52 / 12;
const usd = (v) => `$${Math.round(v).toLocaleString('en-US')}`;
const num = (v) => Math.round(v).toLocaleString('en-US');

const FIELDS = [
  { key: 'calls', label: 'Calls you get per week', min: 5, max: 300, step: 5, format: num },
  { key: 'missed', label: 'Calls that go unanswered', hint: 'Voicemails, missed and hung-up calls', min: 0, max: 60, step: 1, format: (v) => `${v}%` },
  { key: 'book', label: "Of those, callers who'd have booked", min: 5, max: 80, step: 1, format: (v) => `${v}%` },
  { key: 'value', label: 'Average job value', min: 50, max: 5000, step: 25, format: usd },
];
const DEFAULTS = { calls: 60, missed: 20, book: 30, value: 350 };

const Slider = ({ field, value, onChange }) => {
  const id = useId();
  const pct = ((value - field.min) / (field.max - field.min)) * 100;
  return (
    <div>
      <div className="mb-2.5 flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-sm font-semibold text-az-ink">
          {field.label}
          {field.hint && <span className="mt-0.5 block text-xs font-normal text-slate-500">{field.hint}</span>}
        </label>
        <span className="shrink-0 rounded-lg bg-az-mist px-2.5 py-1 font-jakarta text-base font-bold tabular-nums text-az-blue ring-1 ring-az-line">
          {field.format(value)}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={field.min}
        max={field.max}
        step={field.step}
        value={value}
        aria-valuetext={field.format(value)}
        onChange={(e) => onChange(Number(e.target.value))}
        className="az-range"
        style={{ '--p': pct / 100 }}
      />
    </div>
  );
};

/** 20 calls at a glance: the unanswered share shown as missed-call dots. */
const MissedDots = ({ percent }) => {
  const missed = Math.round((percent / 100) * 20);
  return (
    <div className="mt-auto rounded-2xl bg-az-mist p-4 ring-1 ring-az-line">
      <div className="grid w-fit grid-cols-10 gap-1.5" aria-hidden="true">
        {Array.from({ length: 20 }).map((_, i) => {
          const off = i >= 20 - missed;
          return (
            <span
              key={i}
              className={cn(
                'flex h-6 w-6 items-center justify-center rounded-full transition-colors duration-300',
                off ? 'bg-rose-500 text-white' : 'bg-white text-az-blue ring-1 ring-az-edge',
              )}
            >
              {off ? <PhoneMissed size={12} /> : <Phone size={11} />}
            </span>
          );
        })}
      </div>
      <p className="mt-3 text-sm text-slate-600">
        <span className="font-semibold text-az-ink">
          {missed} in every 20 calls
        </span>{' '}
        {missed === 1 ? 'goes' : 'go'} unanswered.
      </p>
    </div>
  );
};

const Bar = ({ label, value, ratio, strong }) => (
  <div>
    <div className="mb-1.5 flex items-baseline justify-between text-[13px]">
      <span className="text-white/75">{label}</span>
      <span className={cn('font-semibold tabular-nums', strong ? 'text-white' : 'text-white/90')}>{num(value)}</span>
    </div>
    <div className="h-2 overflow-hidden rounded-full bg-white/15">
      <div
        className={cn('h-full origin-left rounded-full transition-transform duration-500 ease-out', strong ? 'bg-white' : 'bg-white/60')}
        style={{ transform: `scaleX(${value > 0 ? Math.max(ratio, 0.015) : 0})` }}
      />
    </div>
  </div>
);

/**
 * "What are missed calls costing you?": visitors enter their own numbers and see the
 * monthly revenue that unanswered calls could be costing them. Runs entirely in the browser.
 * `previewHref` points the "See Riley answer as your business" link at the Riley preview.
 */
const MissedCallCalculator = ({ id = 'missed-calls', previewHref = '/riley#preview' }) => {
  const [v, setV] = useState(DEFAULTS);
  const set = (key) => (val) => setV((s) => ({ ...s, [key]: val }));

  const monthlyCalls = v.calls * WEEKS_PER_MONTH;
  const missedCalls = monthlyCalls * (v.missed / 100);
  const lostJobs = missedCalls * (v.book / 100);
  const monthly = lostJobs * v.value;

  const PreviewLink = previewHref.startsWith('#') ? 'a' : Link;
  const linkProps = previewHref.startsWith('#') ? { href: previewHref } : { to: previewHref };

  return (
    <div className="bg-white px-2 py-4 sm:px-3 md:px-4 md:py-6">
      <section
        id={id}
        aria-labelledby={`${id}-title`}
        className="relative isolate scroll-mt-24 overflow-hidden rounded-[32px] bg-[linear-gradient(135deg,#EEF4FF_0%,#F4F1FF_100%)] py-20 ring-1 ring-az-edge md:rounded-[48px] md:py-28"
      >
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[520px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(69,23,234,0.10),transparent)]" />
        <div className="container mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-4xl text-center md:mb-14">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-az-blue ring-1 ring-az-line">
              <PhoneMissed size={14} aria-hidden="true" /> Missed-call calculator
            </span>
            <h2 id={`${id}-title`} className="mt-5 font-jakarta text-3xl font-extrabold leading-tight tracking-tight text-az-ink md:text-5xl">
              What are missed calls <span className="text-azync">costing you?</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">Move the sliders to match your business. Nothing you enter leaves your browser.</p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ type: 'spring', stiffness: 80, damping: 18 }}
            className="grid overflow-hidden rounded-[28px] bg-white shadow-[0_40px_100px_-40px_rgba(16,64,180,0.45)] ring-1 ring-az-line lg:grid-cols-[1.05fr_1fr]"
          >
            {/* Inputs */}
            <div className="flex flex-col gap-7 p-6 sm:p-8 md:p-10">
              {FIELDS.map((f) => (
                <Slider key={f.key} field={f} value={v[f.key]} onChange={set(f.key)} />
              ))}
              <MissedDots percent={v.missed} />
            </div>

            {/* Result */}
            <div className="relative flex flex-col bg-azync p-6 text-white sm:p-8 md:p-10">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_60%_at_100%_0%,rgba(255,255,255,0.16),transparent_60%)]" />
              <div className="relative flex flex-1 flex-col">
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-white/70">Revenue you could be missing</p>
                <p className="mt-2 font-jakarta text-5xl font-extrabold tracking-tight md:text-6xl">
                  <CountUp value={monthly} format={usd} />
                  <span className="ml-1.5 text-xl font-bold text-white/70 md:text-2xl">/ month</span>
                </p>
                <p className="mt-2 text-white/80">
                  About <span className="font-semibold text-white">{usd(monthly * 12)}</span> a year
                </p>

                <div className="mt-8 space-y-4">
                  <Bar label="Calls a month" value={monthlyCalls} ratio={1} />
                  <Bar label="Go unanswered" value={missedCalls} ratio={missedCalls / monthlyCalls} />
                  <Bar label="Would have booked a job" value={lostJobs} ratio={lostJobs / monthlyCalls} strong />
                </div>

                <p className="mt-8 text-[15px] leading-relaxed text-white/90">
                  Riley answers every call on the first ring, day or night, so those callers reach you instead of a competitor.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4 pt-1">
                  <BookMeeting className="shadow-[0_14px_34px_-14px_rgba(11,21,51,0.6)] ring-white/0 focus-visible:ring-white focus-visible:ring-offset-az-violet" />
                  <PreviewLink
                    {...linkProps}
                    className="group/prev inline-flex items-center gap-1.5 rounded-lg text-sm font-semibold text-white/90 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    See Riley answer as your business
                    <ArrowUpRight size={15} className="transition-transform duration-300 group-hover/prev:-translate-y-0.5 group-hover/prev:translate-x-0.5" />
                  </PreviewLink>
                </div>
                <p className="mt-auto pt-8 text-xs text-white/60">An estimate from the numbers you enter, not a guarantee.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default MissedCallCalculator;
