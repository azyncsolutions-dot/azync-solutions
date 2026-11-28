import { SquareKanban, Zap, Globe, Phone, Search, Megaphone } from 'lucide-react';
import { Stage } from '../components/Stage';
import { Panel, Label, Pill, IconTile } from '../components/primitives';
import { theme, alpha, glow } from '../theme';
import { useTimeline, enter, clamp01, money } from '../lib';

const C = theme.colors;

const COLS = [
  { key: 'new', label: 'New lead', color: C.accent },
  { key: 'contacted', label: 'Contacted', color: C.primary },
  { key: 'qualified', label: 'Qualified', color: C.indigo },
  { key: 'booked', label: 'Booked', color: C.success },
];
const SRC = { Website: Globe, Call: Phone, 'Google Ads': Search, Facebook: Megaphone };

// kf: [seconds, column, slot, 'enter'?]   flags: [seconds, text, colorKey]
const CARDS = [
  {
    id: 'E', name: 'Emma D.', job: 'Heat pump install', value: 7400, src: 'Website',
    kf: [[1.2, 'new', 0, 'enter'], [2.6, 'contacted', 0], [4.4, 'qualified', 0], [6.4, 'booked', 0], [9.2, 'booked', 1]],
    flags: [[1.2, 'New lead · from website', 'accent'], [2.6, 'AI texted back in 4s', 'primary'], [4.4, 'Qualified · score 92', 'indigo'], [6.4, 'Booked · Tue 9:00 AM', 'success']],
  },
  {
    id: 'B', name: 'Daniel O.', job: 'New AC system', value: 8900, src: 'Google Ads',
    kf: [[0, 'new', 0], [1.2, 'new', 1], [2.6, 'new', 0], [8.0, 'contacted', 0]],
    flags: [[8.0, 'AI called back', 'primary']],
  },
  { id: 'D', name: 'Marcus L.', job: 'Duct cleaning', value: 650, src: 'Facebook', kf: [[0, 'new', 1], [1.2, 'new', 2], [2.6, 'new', 1], [8.0, 'new', 0]], flags: [] },
  { id: 'C', name: 'Priya S.', job: 'Maintenance plan', value: 299, src: 'Call', kf: [[0, 'contacted', 0], [2.6, 'contacted', 1], [4.4, 'contacted', 0], [8.0, 'contacted', 1]], flags: [] },
  {
    id: 'A', name: 'Sarah M.', job: 'AC repair', value: 450, src: 'Website',
    kf: [[0, 'qualified', 0], [4.4, 'qualified', 1], [6.4, 'qualified', 0], [9.2, 'booked', 0]],
    flags: [[9.2, 'Booked · Wed 1:30 PM', 'success']],
  },
  { id: 'F', name: 'Lena K.', job: 'Furnace tune-up', value: 189, src: 'Call', kf: [[0, 'booked', 0], [6.4, 'booked', 1], [9.2, 'booked', 2]], flags: [] },
];

const GEO = {
  wide: {
    col: (i) => ({ x: 48 + i * 300, y: 124, w: 284, h: 424 }),
    card: { dx: 12, top: 60, step: 110, w: 260, h: 100 },
  },
  narrow: {
    col: (i) => ({ x: 28 + (i % 2) * 300, y: 92 + Math.floor(i / 2) * 304, w: 284, h: 292 }),
    card: { dx: 10, top: 50, step: 76, w: 264, h: 66 },
  },
};

const slotXY = (layoutKey, colKey, slot) => {
  const g = GEO[layoutKey];
  const c = g.col(COLS.findIndex((x) => x.key === colKey));
  return { x: c.x + g.card.dx, y: c.y + g.card.top + slot * g.card.step };
};

const currentKf = (card, t) => {
  let k = -1;
  card.kf.forEach((f, i) => {
    if (t >= f[0]) k = i;
  });
  return k;
};

const Column = ({ col, i, layoutKey }) => {
  const { sp, t } = useTimeline();
  const g = GEO[layoutKey].col(i);
  const p = sp(0.1 + i * 0.08, theme.spring.smooth);
  const count = CARDS.filter((c) => {
    const k = currentKf(c, t);
    return k >= 0 && c.kf[k][1] === col.key;
  }).length;
  return (
    <Panel style={{ left: g.x, top: g.y, width: g.w, height: g.h, ...enter(p, { y: 24 }) }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: layoutKey === 'wide' ? '18px 18px' : '14px 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 700, fontSize: 17 }}>
          <span style={{ width: 9, height: 9, borderRadius: '50%', background: col.color, boxShadow: glow(col.color, 0.25) }} />
          {col.label}
        </div>
        <span
          style={{
            minWidth: 28,
            textAlign: 'center',
            padding: '2px 8px',
            borderRadius: 99,
            fontSize: 14,
            fontWeight: 700,
            fontFamily: theme.fonts.mono,
            color: col.color,
            background: alpha(col.color, 0.14),
          }}
        >
          {count}
        </span>
      </div>
    </Panel>
  );
};

const Card = ({ card, layoutKey }) => {
  const { t, sp, windowed } = useTimeline();
  const k = currentKf(card, t);
  if (k < 0) return null;
  const g = GEO[layoutKey].card;
  const wide = layoutKey === 'wide';
  const f = card.kf[k];
  const cur = slotXY(layoutKey, f[1], f[2]);
  const isEnter = f[3] === 'enter';
  const prevKf = k > 0 ? card.kf[k - 1] : null;
  const prev = isEnter ? { x: cur.x, y: cur.y - 70 } : prevKf ? slotXY(layoutKey, prevKf[1], prevKf[2]) : cur;
  const p = k === 0 && !isEnter && f[0] === 0 ? sp(0.3 + f[2] * 0.08, theme.spring.snappy) : sp(f[0], theme.spring.glide);
  const crossCol = prevKf && prevKf[1] !== f[1];
  const lift = crossCol ? Math.sin(Math.PI * clamp01(p)) : 0;
  const x = prev.x + (cur.x - prev.x) * p;
  const y = prev.y + (cur.y - prev.y) * p - 30 * lift;
  const appear = isEnter || (k === 0 && f[0] === 0) ? p : 1;

  const flag = card.flags
    .map(([at, text, ck]) => ({ at, text, color: C[ck], w: windowed(at + 0.15, at + 1.9, 0.2) }))
    .filter((x) => x.w > 0.01)
    .pop();
  const booked = f[1] === 'booked' && card.flags.some(([at, , ck]) => ck === 'success' && t >= at);
  const hl = flag ? flag.w : 0;
  const hc = flag ? flag.color : C.success;
  const Src = SRC[card.src];

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: g.w,
        height: g.h,
        zIndex: lift > 0.02 ? 30 : flag ? 20 : 10,
        transform: `rotate(${lift * 2.5}deg) scale(${(1 + lift * 0.05) * (0.9 + 0.1 * clamp01(appear))})`,
        opacity: clamp01(appear * 1.4),
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: 16,
          padding: wide ? '14px 16px' : '11px 14px',
          background: C.panelHi,
          border: `1px solid ${hl > 0.01 ? alpha(hc, 0.3 + hl * 0.5) : booked ? alpha(C.success, 0.35) : C.line}`,
          boxShadow: `0 ${18 + lift * 26}px ${36 + lift * 30}px -18px ${alpha(C.black, 0.9)}${hl > 0.01 ? `, ${glow(hc, hl * 0.4)}` : ''}`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <span style={{ fontSize: wide ? 19 : 17, fontWeight: 700, whiteSpace: 'nowrap' }}>{card.name}</span>
          <span style={{ fontSize: wide ? 16 : 15, fontWeight: 600, color: booked ? C.success : C.textDim, fontVariantNumeric: 'tabular-nums' }}>
            {money(card.value)}
          </span>
        </div>
        <div style={{ fontSize: wide ? 15 : 14, color: C.textDim, marginTop: 4, whiteSpace: 'nowrap' }}>{card.job}</div>
        {wide && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 8, fontSize: 13, color: C.textFaint }}>
            <Src size={13} /> {card.src}
          </div>
        )}
      </div>
      {flag && (
        <div
          style={{
            position: 'absolute',
            right: 10,
            top: -15,
            ...enter(flag.w, { y: 8, scale: 0.8 }),
            opacity: flag.w,
          }}
        >
          <Pill color={flag.color} solid size={12} style={{ boxShadow: glow(flag.color, 0.3) }}>
            <Zap size={12} strokeWidth={2.4} />
            {flag.text}
          </Pill>
        </div>
      )}
    </div>
  );
};

const Header = ({ compact }) => {
  const { sp } = useTimeline();
  const p = sp(0, theme.spring.smooth);
  const revenue = 189 + 7400 * sp(6.5, theme.spring.glide) + 450 * sp(9.3, theme.spring.glide);
  return (
    <div
      style={{
        position: 'absolute',
        left: compact ? 28 : 48,
        right: compact ? 28 : 48,
        top: compact ? 26 : 44,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        ...enter(p, { y: -16 }),
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <IconTile icon={SquareKanban} color={C.primary} size={compact ? 42 : 50} active={1} />
        <div style={{ fontFamily: theme.fonts.display, fontSize: compact ? 22 : 26, fontWeight: 800, letterSpacing: '-0.02em' }}>Sales pipeline</div>
        <Pill color={C.success} size={compact ? 12 : 14} icon={Zap}>
          AUTO
        </Pill>
      </div>
      <div style={{ textAlign: 'right' }}>
        {!compact && <Label size={13}>Booked revenue</Label>}
        <div
          style={{
            fontFamily: theme.fonts.display,
            fontWeight: 800,
            fontSize: compact ? 24 : 30,
            color: C.success,
            fontVariantNumeric: 'tabular-nums',
            marginTop: compact ? 0 : 2,
          }}
        >
          {money(revenue)}
        </div>
      </div>
    </div>
  );
};

// Every automated move, derived from the card flags so the log can never drift from the board.
const EVENTS = CARDS.flatMap((card) =>
  card.flags.map(([at, text, ck]) => {
    const kf = card.kf.find((f) => f[0] === at);
    const col = COLS.find((c) => c.key === kf[1]);
    return { at, color: C[ck], who: card.name, col: col.label, why: text.split(' · ').slice(-1)[0], isNew: kf[3] === 'enter' };
  }),
).sort((a, b) => a.at - b.at);

const LogRow = ({ ev }) => {
  const { sp, frame, s } = useTimeline();
  if (frame < s(ev.at + 0.2)) return null;
  const p = sp(ev.at + 0.2, theme.spring.snappy);
  const clockLabel = `09:${String(2 + Math.round(ev.at * 3)).padStart(2, '0')}`;
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        flexShrink: 0,
        height: 40 * clamp01(p),
        marginTop: 4 * clamp01(p),
        padding: '0 14px',
        borderRadius: 10,
        overflow: 'hidden',
        fontSize: 16,
        ...enter(p, { y: 12, x: -10 }),
      }}
    >
      <span style={{ fontFamily: theme.fonts.mono, fontSize: 13, color: C.textFaint }}>{clockLabel}</span>
      <Zap size={15} color={ev.color} strokeWidth={2.4} />
      <span style={{ fontWeight: 600 }}>{ev.who}</span>
      <span style={{ color: C.textDim }}>{ev.isNew ? 'added to' : 'moved to'}</span>
      <span style={{ fontWeight: 600, color: ev.color }}>{ev.col}</span>
      <span style={{ marginLeft: 'auto', fontSize: 14, color: C.textDim }}>{ev.why}</span>
    </div>
  );
};

const ActivityLog = () => {
  const { sp } = useTimeline();
  return (
    <Panel style={{ left: 48, right: 48, top: 562, height: 110, ...enter(sp(0.4), { y: 20 }) }}>
      <div style={{ position: 'absolute', left: 20, top: 14 }}>
        <Label size={12}>Automation log</Label>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 160,
          right: 10,
          top: 0,
          bottom: 8,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          overflow: 'hidden',
          maskImage: 'linear-gradient(180deg, transparent 0%, black 40%)',
          WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, black 40%)',
        }}
      >
        {EVENTS.map((ev) => (
          <LogRow key={ev.at + ev.who} ev={ev} />
        ))}
      </div>
    </Panel>
  );
};

export const CRMPipeline = () => {
  const { wide } = useTimeline();
  const key = wide ? 'wide' : 'narrow';
  return (
    <Stage tint="primary" tint2="accent">
      <Header compact={!wide} />
      {COLS.map((col, i) => (
        <Column key={col.key} col={col} i={i} layoutKey={key} />
      ))}
      {wide && <ActivityLog />}
      {CARDS.map((card) => (
        <Card key={card.id} card={card} layoutKey={key} />
      ))}
    </Stage>
  );
};
