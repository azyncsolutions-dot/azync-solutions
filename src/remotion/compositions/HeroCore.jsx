import { PhoneCall, Bot, Workflow, SquareKanban } from 'lucide-react';
import { Stage } from '../components/Stage';
import { Label, LiveDot, Toast } from '../components/primitives';
import { theme, alpha, glow } from '../theme';
import { useTimeline, clamp01 } from '../lib';

const C = theme.colors;
const CX = 320;
const CY = 292;
const R = 158;
const TILT = 0.38;
const EVENT_LEN = 5;

// Fibonacci sphere: evenly spread points, computed once.
const N_POINTS = 190;
const POINTS = Array.from({ length: N_POINTS }, (_, i) => {
  const y = 1 - (i / (N_POINTS - 1)) * 2;
  const r = Math.sqrt(1 - y * y);
  const th = Math.PI * (3 - Math.sqrt(5)) * i;
  return { x: Math.cos(th) * r, y, z: Math.sin(th) * r };
});
// Each point links to its 2 nearest neighbours → a neural-network sphere. Computed once.
const LINKS = (() => {
  const seen = new Set();
  const out = [];
  POINTS.forEach((p, i) => {
    POINTS.map((q, j) => ({ j, d: (p.x - q.x) ** 2 + (p.y - q.y) ** 2 + (p.z - q.z) ** 2 }))
      .filter((o) => o.j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, 2)
      .forEach(({ j }) => {
        const key = i < j ? `${i}-${j}` : `${j}-${i}`;
        if (!seen.has(key)) {
          seen.add(key);
          out.push([i, j]);
        }
      });
  });
  return out;
})();

const ARCS = [
  [12, 88],
  [40, 131],
  [70, 160],
  [101, 25],
];

const CHIPS = [
  { label: 'Voice agent', icon: PhoneCall, color: C.primary, x: 150, y: 108 },
  { label: 'AI agents', icon: Bot, color: C.indigo, x: 500, y: 146 },
  { label: 'Automations', icon: Workflow, color: C.accent, x: 144, y: 430 },
  { label: 'CRM pipelines', icon: SquareKanban, color: C.success, x: 494, y: 400 },
];

const EVENTS = [
  { chip: 0, icon: PhoneCall, title: 'Emergency call answered', sub: 'Riley · after hours, first ring' },
  { chip: 1, icon: Bot, title: '14 follow-ups drafted', sub: 'AI agent · finished in 6.4s' },
  { chip: 2, icon: Workflow, title: 'Hot lead routed', sub: 'Score 92 → appointment booked' },
  { chip: 3, icon: SquareKanban, title: 'Deal moved to Booked', sub: 'Heat pump install · $7,400' },
];

const project = (p, a) => {
  const x = p.x * Math.cos(a) + p.z * Math.sin(a);
  const z = -p.x * Math.sin(a) + p.z * Math.cos(a);
  const y2 = p.y * Math.cos(TILT) - z * Math.sin(TILT);
  const z2 = p.y * Math.sin(TILT) + z * Math.cos(TILT);
  return { x: CX + x * R, y: CY + y2 * R, z: z2 };
};

const Globe = () => {
  const { phase, frame, durationInFrames } = useTimeline();
  const a = phase(1);
  const pts = POINTS.map((p) => project(p, a));
  const local = (frame % (durationInFrames / 4)) / (durationInFrames / 4);
  return (
    <svg width={640} height={640} style={{ position: 'absolute', inset: 0 }}>
      <defs>
        <radialGradient id="heroCore" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={C.primary} stopOpacity="0.55" />
          <stop offset="55%" stopColor={C.indigo} stopOpacity="0.18" />
          <stop offset="100%" stopColor={C.indigo} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={CX} cy={CY} r={R * 1.55} fill="url(#heroCore)" />
      <ellipse cx={CX} cy={CY} rx={R * 1.32} ry={R * 1.32 * Math.sin(TILT + 0.15)} fill="none" stroke={alpha(C.primarySoft, 0.18)} strokeWidth={1.2} strokeDasharray="2 7" />
      <ellipse
        cx={CX}
        cy={CY}
        rx={R * 1.18}
        ry={R * 0.42}
        fill="none"
        stroke={alpha(C.accent, 0.16)}
        strokeWidth={1.2}
        transform={`rotate(-24 ${CX} ${CY})`}
      />
      {LINKS.map(([i, j]) => {
        const a1 = pts[i];
        const b1 = pts[j];
        const d = ((a1.z + b1.z) / 2 + 1) / 2;
        return <line key={`${i}-${j}`} x1={a1.x} y1={a1.y} x2={b1.x} y2={b1.y} stroke={C.primarySoft} strokeWidth={0.8} opacity={d * d * 0.32} />;
      })}
      {pts.map((p, i) => {
        const d = (p.z + 1) / 2;
        return <circle key={i} cx={p.x} cy={p.y} r={1.2 + d * 2.6} fill={d > 0.5 ? C.primarySoft : C.indigo} opacity={0.12 + d * 0.88} />;
      })}
      {ARCS.map(([i1, i2], k) => {
        const p1 = pts[i1];
        const p2 = pts[i2];
        if (p1.z < 0.05 || p2.z < 0.05) return null;
        const mx = (p1.x + p2.x) / 2;
        const my = (p1.y + p2.y) / 2;
        const ox = mx - CX;
        const oy = my - CY;
        const k2 = 1.45;
        const d = `M ${p1.x} ${p1.y} Q ${CX + ox * k2} ${CY + oy * k2 - 40} ${p2.x} ${p2.y}`;
        const lt = local - k * 0.1;
        const draw = theme.ease.inOut(clamp01(lt / 0.4));
        const out = theme.ease.in(clamp01((lt - 0.55) / 0.3));
        const fade = clamp01(Math.min(p1.z, p2.z) * 2.5) * (1 - out);
        return (
          <g key={k} opacity={fade}>
            <path
              d={d}
              fill="none"
              stroke={k % 2 ? C.accent : C.primarySoft}
              strokeWidth={2.2}
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray="1 1"
              strokeDashoffset={1 - draw}
              style={{ filter: `drop-shadow(0 0 4px ${k % 2 ? C.accent : C.primary})` }}
            />
            <circle cx={p1.x} cy={p1.y} r={4} fill={C.white} opacity={draw} />
            <circle cx={p2.x} cy={p2.y} r={4} fill={C.white} opacity={draw >= 0.98 ? 1 : 0} />
          </g>
        );
      })}
    </svg>
  );
};

const Chip = ({ c, i, active }) => {
  const { phase } = useTimeline();
  const float = Math.sin(phase(2) + i * 1.7) * 7;
  return (
    <div
      style={{
        position: 'absolute',
        left: c.x,
        top: c.y + float,
        transform: `translate(-50%, -50%) scale(${1 + active * 0.06})`,
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '9px 16px 9px 9px',
        borderRadius: 16,
        whiteSpace: 'nowrap',
        background: C.panelHi,
        border: `1px solid ${alpha(c.color, 0.25 + active * 0.6)}`,
        boxShadow: active > 0.05 ? glow(c.color, active * 0.5) : `0 18px 40px -18px ${alpha(C.black, 0.9)}`,
      }}
    >
      <div
        style={{
          width: 34,
          height: 34,
          borderRadius: 11,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: active > 0.5 ? C.white : c.color,
          background: active > 0.5 ? `linear-gradient(140deg, ${c.color}, ${alpha(c.color, 0.6)})` : alpha(c.color, 0.16),
        }}
      >
        <c.icon size={18} strokeWidth={2.2} />
      </div>
      <span style={{ fontSize: 16, fontWeight: 700 }}>{c.label}</span>
      <LiveDot size={7} color={c.color} cycles={6 + i} />
    </div>
  );
};

const Packet = ({ c, start }) => {
  const { ramp, t } = useTimeline();
  if (t < start || t > start + 0.9) return null;
  const u = ramp(start, start + 0.7, theme.ease.inOut);
  const x = c.x + (CX - c.x) * u;
  const y = c.y + (CY - c.y) * u;
  return (
    <>
      <svg width={640} height={640} style={{ position: 'absolute', inset: 0 }}>
        <line x1={c.x} y1={c.y} x2={x} y2={y} stroke={c.color} strokeOpacity={0.5 * (1 - u * 0.6)} strokeWidth={2} strokeLinecap="round" />
      </svg>
      <div
        style={{
          position: 'absolute',
          left: x - 7,
          top: y - 7,
          width: 14,
          height: 14,
          borderRadius: '50%',
          background: C.white,
          boxShadow: glow(c.color, 0.5),
          opacity: 1 - ramp(start + 0.7, start + 0.9),
        }}
      />
    </>
  );
};

const CorePulse = ({ start }) => {
  const { ramp, t } = useTimeline();
  if (t < start) return null;
  const q = ramp(start, start + 0.9);
  if (q >= 1) return null;
  return (
    <div
      style={{
        position: 'absolute',
        left: CX - R,
        top: CY - R,
        width: R * 2,
        height: R * 2,
        borderRadius: '50%',
        border: `2px solid ${alpha(C.primarySoft, 0.8)}`,
        transform: `scale(${0.85 + q * 0.5})`,
        opacity: 1 - q,
      }}
    />
  );
};

export const HeroCore = () => {
  const { t, windowed } = useTimeline();
  const idx = Math.min(EVENTS.length - 1, Math.floor(t / EVENT_LEN));
  const base = idx * EVENT_LEN;
  const ev = EVENTS[idx];
  return (
    <Stage tint="primary" tint2="indigo" loopExit={false}>
      <div style={{ position: 'absolute', left: 30, right: 30, top: 26, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Label size={13} color={C.textDim}>
          Live operations
        </Label>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, fontWeight: 600, color: C.success }}>
          <LiveDot size={8} /> 4 / 4 systems online
        </div>
      </div>
      <Globe />
      <CorePulse start={base + 0.95} />
      {CHIPS.map((c, i) => (
        <Chip key={c.label} c={c} i={i} active={i === ev.chip ? windowed(base + 0.1, base + EVENT_LEN - 0.2, 0.3) : 0} />
      ))}
      <Packet c={CHIPS[ev.chip]} start={base + 0.3} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 528, display: 'flex', justifyContent: 'center' }}>
        <Toast
          key={idx}
          at={base + 1.0}
          until={base + EVENT_LEN - 0.45}
          icon={ev.icon}
          title={ev.title}
          sub={ev.sub}
          color={CHIPS[ev.chip].color}
          style={{ position: 'relative' }}
        />
      </div>
    </Stage>
  );
};
