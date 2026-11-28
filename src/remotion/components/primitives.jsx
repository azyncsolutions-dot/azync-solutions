import { theme, alpha, glow } from '../theme';
import { useTimeline, clamp01, enter, noise } from '../lib';

export const Panel = ({ children, style, hi = false, ...rest }) => (
  <div
    style={{
      position: 'absolute',
      background: hi ? theme.colors.panelHi : theme.colors.panel,
      border: `1px solid ${hi ? theme.colors.lineHi : theme.colors.line}`,
      borderRadius: theme.radius.lg,
      boxShadow: `inset 0 1px 0 ${alpha(theme.colors.white, 0.06)}, 0 30px 70px -30px ${alpha(theme.colors.black, 0.8)}`,
      overflow: 'hidden',
      ...style,
    }}
    {...rest}
  >
    {children}
  </div>
);

/** Panel that enters with a spring (fade + rise + scale) at `at` seconds. */
export const EnterPanel = ({ at = 0, style, children, hi, y = 30 }) => {
  const { sp } = useTimeline();
  const p = sp(at, theme.spring.smooth);
  return (
    <Panel hi={hi} style={{ ...style, ...enter(p, { y }) }}>
      {children}
    </Panel>
  );
};

export const Label = ({ children, color = theme.colors.textFaint, size = 15, style }) => (
  <div
    style={{
      fontFamily: theme.fonts.mono,
      fontSize: size,
      letterSpacing: '0.08em',
      textTransform: 'uppercase',
      color,
      ...style,
    }}
  >
    {children}
  </div>
);

export const Pill = ({ children, color = theme.colors.primary, icon: Icon, size = 16, solid = false, style }) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      padding: `${size * 0.42}px ${size * 0.8}px`,
      borderRadius: theme.radius.pill,
      fontSize: size,
      fontWeight: 600,
      letterSpacing: '0.01em',
      whiteSpace: 'nowrap',
      color: solid ? theme.colors.white : color,
      background: solid ? color : alpha(color, 0.14),
      border: `1px solid ${alpha(color, solid ? 0.9 : 0.34)}`,
      ...style,
    }}
  >
    {Icon && <Icon size={size * 1.05} strokeWidth={2.2} />}
    {children}
  </div>
);

/** Pulsing status dot. Pulse is loop-safe (whole cycles per loop). */
export const LiveDot = ({ color = theme.colors.success, size = 10, cycles = 8 }) => {
  const { frame, durationInFrames } = useTimeline();
  const ph = ((frame * cycles) % durationInFrames) / durationInFrames;
  const e = theme.ease.out(ph);
  return (
    <span style={{ position: 'relative', width: size, height: size, display: 'inline-block', flexShrink: 0 }}>
      <span
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '50%',
          background: color,
          transform: `scale(${1 + e * 1.6})`,
          opacity: (1 - e) * 0.55,
        }}
      />
      <span style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: color, boxShadow: glow(color, 0.3) }} />
    </span>
  );
};

/** Check badge: circle pops (bouncy), tick draws on. */
export const Check = ({ at, size = 26, color = theme.colors.success }) => {
  const { sp, ramp } = useTimeline();
  const p = sp(at, theme.spring.bouncy);
  const d = ramp(at + 0.08, at + 0.45);
  if (p <= 0.001) return <span style={{ width: size, height: size, display: 'inline-block', flexShrink: 0 }} />;
  return (
    <span
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        flexShrink: 0,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: alpha(color, 0.18),
        border: `1.5px solid ${alpha(color, 0.7)}`,
        transform: `scale(${p})`,
        opacity: clamp01(p * 1.5),
      }}
    >
      <svg width={size * 0.62} height={size * 0.62} viewBox="0 0 24 24" fill="none">
        <path
          d="M5 12.5l4.5 4.5L19 7.5"
          stroke={color}
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={24}
          strokeDashoffset={24 * (1 - d)}
        />
      </svg>
    </span>
  );
};

/** Constant-rate rotation is the one place uniform motion is correct. */
export const Spinner = ({ size = 22, color = theme.colors.primary }) => {
  const { frame } = useTimeline();
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" style={{ transform: `rotate(${frame * 14}deg)`, flexShrink: 0 }}>
      <circle cx="12" cy="12" r="9" stroke={alpha(color, 0.22)} strokeWidth="3" fill="none" />
      <path d="M12 3a9 9 0 0 1 9 9" stroke={color} strokeWidth="3" strokeLinecap="round" fill="none" />
    </svg>
  );
};

export const TypingDots = ({ color = theme.colors.textDim, size = 9 }) => {
  const { frame } = useTimeline();
  return (
    <span style={{ display: 'inline-flex', gap: size * 0.6, alignItems: 'center', height: size * 2.4 }}>
      {[0, 1, 2].map((i) => {
        const b = Math.max(0, Math.sin(frame / 3.2 - i * 0.9));
        return (
          <span
            key={i}
            style={{
              width: size,
              height: size,
              borderRadius: '50%',
              background: color,
              opacity: 0.4 + b * 0.6,
              transform: `translateY(${-b * size * 0.5}px)`,
            }}
          />
        );
      })}
    </span>
  );
};

/**
 * Streaming text. `parts` = [{ t: 'text', hl?: true }] so personalised tokens can glow.
 * Characters stream between `from` and `from + dur` seconds.
 */
export const Typed = ({ text, parts, from, dur, caret = true, hlColor = theme.colors.accent, style }) => {
  const { ramp, frame } = useTimeline();
  const segs = parts || [{ t: text }];
  const total = segs.reduce((n, p) => n + p.t.length, 0);
  const shown = Math.round(ramp(from, from + dur, theme.ease.steady) * total);
  const typing = shown > 0 && shown < total;
  const starts = segs.map((_, i) => segs.slice(0, i).reduce((n, p) => n + p.t.length, 0));
  return (
    <span style={style}>
      {segs.map((p, i) => {
        const take = Math.max(0, Math.min(p.t.length, shown - starts[i]));
        if (!take) return null;
        const str = p.t.slice(0, take);
        return p.hl ? (
          <span
            key={i}
            style={{
              color: hlColor,
              background: alpha(hlColor, 0.14),
              borderRadius: 6,
              padding: '0 4px',
              boxShadow: `inset 0 -2px 0 ${alpha(hlColor, 0.6)}`,
            }}
          >
            {str}
          </span>
        ) : (
          <span key={i}>{str}</span>
        );
      })}
      {caret && typing && (
        <span
          style={{
            display: 'inline-block',
            width: '0.5em',
            height: '1.05em',
            marginLeft: 2,
            verticalAlign: '-0.15em',
            borderRadius: 2,
            background: theme.colors.primarySoft,
            opacity: Math.sin(frame / 2.2) > -0.3 ? 0.9 : 0.15,
          }}
        />
      )}
    </span>
  );
};

/** Voice waveform; `level` 0..1 scales how loud the speaker is. */
export const Waveform = ({ bars = 28, width = 300, height = 64, level = 1, color = theme.colors.primary }) => {
  const { frame } = useTimeline();
  const bw = width / bars;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: bw * 0.32, width, height }}>
      {Array.from({ length: bars }).map((_, i) => {
        const env = Math.sin((i / (bars - 1)) * Math.PI) * 0.75 + 0.25;
        const n =
          Math.abs(Math.sin(frame * 0.42 + i * 1.7) * Math.sin(frame * 0.17 + i * 0.63)) * 0.8 +
          noise(i + Math.floor(frame / 2) * 0.37) * 0.2;
        const h = Math.max(4, height * (0.08 + 0.92 * n * env * level));
        return (
          <div
            key={i}
            style={{
              flex: 1,
              height: h,
              borderRadius: 99,
              background: `linear-gradient(180deg, ${theme.colors.primarySoft}, ${color})`,
              opacity: 0.35 + 0.65 * level,
            }}
          />
        );
      })}
    </div>
  );
};

export const Avatar = ({ initials, color = theme.colors.indigo, size = 48 }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: '50%',
      flexShrink: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: theme.fonts.display,
      fontWeight: 700,
      fontSize: size * 0.36,
      color: theme.colors.white,
      background: `linear-gradient(140deg, ${color}, ${alpha(color, 0.55)})`,
      border: `1px solid ${alpha(theme.colors.white, 0.18)}`,
    }}
  >
    {initials}
  </div>
);

export const IconTile = ({ icon: Icon, color = theme.colors.primary, size = 44, active = 0 }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: size * 0.3,
      flexShrink: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: active > 0.5 ? theme.colors.white : color,
      background: active > 0.5 ? `linear-gradient(140deg, ${color}, ${alpha(color, 0.6)})` : alpha(color, 0.14),
      border: `1px solid ${alpha(color, 0.35 + active * 0.4)}`,
      boxShadow: active > 0 ? glow(color, 0.35 * active) : 'none',
    }}
  >
    <Icon size={size * 0.5} strokeWidth={2.1} />
  </div>
);

/** Notification toast that slides in at `at` and optionally leaves at `until`. */
export const Toast = ({ at, until, icon: Icon, title, sub, color = theme.colors.success, style, size = 1 }) => {
  const { sp, ramp } = useTimeline();
  const p = sp(at, theme.spring.snappy);
  const q = until ? ramp(until, until + 0.3, theme.ease.in) : 0;
  if (p <= 0.001) return null;
  return (
    <div
      style={{
        position: 'absolute',
        display: 'flex',
        alignItems: 'center',
        gap: 14 * size,
        padding: `${14 * size}px ${20 * size}px ${14 * size}px ${14 * size}px`,
        borderRadius: 18 * size,
        background: theme.colors.panelHi,
        border: `1px solid ${alpha(color, 0.45)}`,
        boxShadow: `0 24px 60px -20px ${alpha(theme.colors.black, 0.9)}, ${glow(color, 0.25)}`,
        ...enter(p, { y: 30, scale: 0.9 }),
        opacity: clamp01(p * 1.25) * (1 - q),
        ...style,
      }}
    >
      <div
        style={{
          width: 42 * size,
          height: 42 * size,
          borderRadius: 13 * size,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: alpha(color, 0.18),
          color,
        }}
      >
        <Icon size={22 * size} strokeWidth={2.2} />
      </div>
      <div>
        <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 19 * size, color: theme.colors.text, whiteSpace: 'nowrap' }}>
          {title}
        </div>
        {sub && <div style={{ fontSize: 15 * size, color: theme.colors.textDim, marginTop: 2, whiteSpace: 'nowrap' }}>{sub}</div>}
      </div>
    </div>
  );
};

/** Shimmering placeholder bar for "not filled yet" fields. */
export const Skeleton = ({ width = 160, height = 14 }) => {
  const { frame } = useTimeline();
  const x = ((frame * 6) % 400) - 100;
  return (
    <div
      style={{
        width,
        height,
        borderRadius: 6,
        background: `linear-gradient(90deg, ${alpha(theme.colors.white, 0.05)} ${x - 60}px, ${alpha(theme.colors.white, 0.14)} ${x}px, ${alpha(theme.colors.white, 0.05)} ${x + 60}px)`,
      }}
    />
  );
};
