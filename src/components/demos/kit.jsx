import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { animate, motion, useMotionValue, useTransform } from 'framer-motion';
import { cn } from '../../utils/cn';

/** Root element for every demo: pauses all CSS animation when off-screen. */
export const DemoRoot = ({ rootRef, active, className, children, label }) => (
  <div ref={rootRef} data-active={active ? 'true' : 'false'} className={cn('demo h-full w-full', className)} role="group" aria-label={label}>
    {children}
  </div>
);

/** Text that fades in word by word (pure CSS — no per-frame JS). */
export const Words = ({ text, parts, delay = 0, stagger = 0.04, className }) => {
  const segs = parts || [{ t: text }];
  const offsets = segs.map((_, si) => segs.slice(0, si).reduce((n, s) => n + s.t.split(' ').length, 0));
  return (
    <span className={className}>
      {segs.map((seg, si) => (
        <span key={si} className={seg.hl ? 'rounded-md bg-blue-50 px-1 font-semibold text-az-blue ring-1 ring-blue-200' : undefined}>
          {seg.t.split(' ').map((w, wi, arr) => (
            <Fragment key={wi}>
              <span className="demo-word" style={{ animationDelay: `${delay + (offsets[si] + wi) * stagger}s` }}>
                {w}
              </span>
              {wi < arr.length - 1 ? ' ' : ''}
            </Fragment>
          ))}
          {si < segs.length - 1 && !/^[.,!?]/.test(segs[si + 1].t) ? ' ' : ''}
        </span>
      ))}
    </span>
  );
};

export const CheckBadge = ({ className, size = 18, tone = 'success' }) => (
  <span
    className={cn(
      'demo-pop inline-flex shrink-0 items-center justify-center rounded-full text-white',
      tone === 'success' ? 'bg-emerald-500' : 'bg-azync',
      className,
    )}
    style={{ width: size, height: size }}
  >
    <svg width={size * 0.6} height={size * 0.6} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path className="demo-check" d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </span>
);

export const Spinner = ({ className }) => (
  <span className={cn('demo-spin inline-block h-3.5 w-3.5 shrink-0 rounded-full border-2 border-blue-100 border-t-az-blue', className)} aria-hidden="true" />
);

export const TypingDots = () => (
  <span className="demo-dots inline-flex items-center gap-1" aria-label="typing">
    <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
    <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
    <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
  </span>
);

export const LiveDot = ({ className = 'bg-emerald-500' }) => (
  <span className="relative inline-flex h-2 w-2 shrink-0">
    <span className={cn('demo-ring absolute inset-0 rounded-full', className)} />
    <span className={cn('relative inline-flex h-2 w-2 rounded-full', className)} />
  </span>
);

const BAR_DURATIONS = [0.9, 0.7, 1.1, 0.8, 1.0, 0.65, 0.95, 0.75, 1.05, 0.85];
/** Voice waveform built from CSS-animated bars (scaleY only). */
export const Waveform = ({ bars = 20, active = true, className }) => (
  <div className={cn('flex h-8 items-center gap-[3px]', className)} aria-hidden="true">
    {Array.from({ length: bars }).map((_, i) => (
      <span
        key={i}
        className={cn('w-[3px] flex-1 rounded-full bg-gradient-to-t from-az-violet to-az-blue transition-opacity duration-300', active ? 'demo-bar' : 'scale-y-[0.18] opacity-40')}
        style={{
          height: `${35 + Math.sin((i / (bars - 1)) * Math.PI) * 65}%`,
          '--d': `${BAR_DURATIONS[i % BAR_DURATIONS.length]}s`,
          animationDelay: `${(i % 5) * -0.13}s`,
        }}
      />
    ))}
  </div>
);

/** Number that counts up smoothly whenever `value` changes (Framer motion value, no React re-renders). */
export const CountUp = ({ value, format = (v) => Math.round(v).toLocaleString('en-US'), className }) => {
  const mv = useMotionValue(0);
  const text = useTransform(mv, format);
  useEffect(() => {
    const c = animate(mv, value, { duration: 1.1, ease: [0.16, 1, 0.3, 1] });
    return () => c.stop();
  }, [mv, value]);
  return <motion.span className={cn('tabular-nums', className)}>{text}</motion.span>;
};

/** Horizontal step tracker: icons + one-word labels, filled as steps complete. */
export const Steps = ({ steps, done, className }) => (
  <div className={cn('flex items-start', className)}>
    {steps.map((s, i) => {
      const isDone = i < done;
      const isNow = i === done;
      return (
        <Fragment key={s.label}>
          <div className="flex w-16 shrink-0 flex-col items-center gap-1.5">
            <span
              className={cn(
                'relative flex h-9 w-9 items-center justify-center rounded-full transition-all duration-500',
                isDone
                  ? 'bg-azync text-white shadow-[0_6px_16px_-6px_rgba(16,109,255,0.8)]'
                  : isNow
                    ? 'bg-white text-az-blue shadow-[0_6px_16px_-8px_rgba(16,109,255,0.55)] ring-2 ring-az-blue'
                    : 'bg-white text-slate-300 ring-1 ring-az-line',
              )}
            >
              <s.icon size={16} />
            </span>
            <span className={cn('text-[11px] font-semibold transition-colors duration-500', isDone || isNow ? 'text-az-ink' : 'text-slate-400')}>{s.label}</span>
          </div>
          {i < steps.length - 1 && (
            <span className="mt-[18px] h-[2px] flex-1 overflow-hidden rounded-full bg-az-line">
              <span className={cn('block h-full origin-left bg-azync transition-transform duration-700 ease-out', isDone ? 'scale-x-100' : 'scale-x-0')} />
            </span>
          )}
        </Fragment>
      );
    })}
  </div>
);

/**
 * Lays out children in a fixed design-size coordinate system and scales the whole
 * thing to fit its box (like object-fit: contain). Diagrams stay pixel-exact
 * at any card size, and the scale is a single compositor-only transform.
 */
export const FitBox = ({ width, height, className, children }) => {
  const ref = useRef(null);
  const [k, setK] = useState(1);
  useLayoutEffect(() => {
    const el = ref.current;
    const ro = new ResizeObserver(([e]) => {
      const { width: w, height: h } = e.contentRect;
      if (w && h) setK(Math.min(w / width, h / height));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [width, height]);
  return (
    <div ref={ref} className={cn('relative', className)}>
      <div style={{ position: 'absolute', left: '50%', top: '50%', width, height, transform: `translate(-50%, -50%) scale(${k})` }}>{children}</div>
    </div>
  );
};

/** iOS-style segmented control used by demos for visitor interaction. */
export const Segmented = ({ options, value, onChange, className }) => (
  <div className={cn('flex rounded-full bg-slate-100 p-1 ring-1 ring-az-line', className)} role="radiogroup">
    {options.map((o) => (
      <button
        key={o.id}
        type="button"
        role="radio"
        aria-checked={value === o.id}
        onClick={() => onChange(o.id)}
        className={cn(
          'cursor-pointer whitespace-nowrap rounded-full px-3 py-1 text-[11.5px] font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-az-blue',
          value === o.id ? 'bg-white text-az-blue shadow-[0_2px_8px_-2px_rgba(16,24,40,0.18)]' : 'text-slate-500 hover:text-az-ink',
        )}
      >
        {o.label}
      </button>
    ))}
  </div>
);

/** Brand-gradient icon tile. */
export const AppIcon = ({ icon: Icon, size = 40, className, muted = false }) => (
  <span
    className={cn(
      'flex shrink-0 items-center justify-center rounded-[28%] transition-all duration-500',
      muted ? 'bg-white text-slate-400 ring-1 ring-az-line' : 'bg-azync text-white shadow-[0_8px_20px_-8px_rgba(16,109,255,0.7)]',
      className,
    )}
    style={{ width: size, height: size }}
  >
    <Icon size={size * 0.46} />
  </span>
);
