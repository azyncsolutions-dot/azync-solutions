import { UserPlus, Sparkles, CalendarCheck, BellRing, MessageSquareText, Database, Workflow } from 'lucide-react';
import { Stage } from '../components/Stage';
import { Panel, Pill, LiveDot, Check, Spinner, IconTile, Avatar, Toast } from '../components/primitives';
import { theme, alpha, glow } from '../theme';
import { useTimeline, enter, bezierPoint } from '../lib';

const C = theme.colors;

const NODES = {
  trigger: { icon: UserPlus, title: 'New lead', sub: 'Form · ads · calls', color: C.accent },
  ai: { icon: Sparkles, title: 'AI qualifies', sub: 'Intent + budget', color: C.indigo },
  book: { icon: CalendarCheck, title: 'Book appointment', sub: 'If score ≥ 80', color: C.success },
  notify: { icon: BellRing, title: 'Alert the team', sub: 'SMS + Slack', color: C.amber },
  nurture: { icon: MessageSquareText, title: 'SMS + email drip', sub: 'If score < 80', color: C.primary },
  crm: { icon: Database, title: 'Update CRM', sub: 'Stage + notes', color: C.primarySoft },
};
const ORDER = ['trigger', 'ai', 'book', 'nurture', 'notify', 'crm'];

const LAYOUT = {
  wide: {
    w: 258,
    h: 84,
    pos: { trigger: [166, 372], ai: [460, 372], book: [780, 244], notify: [1092, 244], nurture: [780, 500], crm: [1092, 500] },
  },
  narrow: {
    w: 264,
    h: 78,
    pos: { trigger: [320, 140], ai: [320, 276], book: [166, 418], nurture: [474, 418], notify: [166, 556], crm: [474, 556] },
  },
};

const EDGES = [
  ['trigger', 'ai'],
  ['ai', 'book'],
  ['book', 'notify'],
  ['ai', 'nurture'],
  ['nurture', 'crm'],
];

const HOP = 0.55;
const WORK = { trigger: 0.25, ai: 0.8, book: 0.35, notify: 0.3, nurture: 0.35, crm: 0.3 };
const RUNS = [
  { lead: 'Sarah M.', initials: 'SM', score: 92, tier: 'Hot', outcome: 'Booked Tue 9:00 AM', path: ['trigger', 'ai', 'book', 'notify'], start: 1.8 },
  { lead: 'Tom R.', initials: 'TR', score: 54, tier: 'Warm', outcome: 'Added to 5-day drip', path: ['trigger', 'ai', 'nurture', 'crm'], start: 5.6 },
];

// Pure schedule: when each packet departs/arrives and when each node works.
const SCHEDULE = (() => {
  const hops = [];
  const visits = [];
  RUNS.forEach((run, r) => {
    let t = run.start;
    run.path.forEach((node, i) => {
      const leave = t + WORK[node];
      visits.push({ node, run: r, arrive: t, leave });
      const next = run.path[i + 1];
      if (next) {
        hops.push({ from: node, to: next, run: r, depart: leave, arrive: leave + HOP });
        t = leave + HOP;
      } else {
        run.end = leave;
      }
    });
  });
  return { hops, visits };
})();

const geom = (a, b, layoutKey) => {
  const L = LAYOUT[layoutKey];
  const [ax, ay] = L.pos[a];
  const [bx, by] = L.pos[b];
  let p0;
  let p1;
  let p2;
  let p3;
  if (layoutKey === 'wide') {
    p0 = { x: ax + L.w / 2, y: ay };
    p3 = { x: bx - L.w / 2, y: by };
    const dx = (p3.x - p0.x) * 0.55;
    p1 = { x: p0.x + dx, y: p0.y };
    p2 = { x: p3.x - dx, y: p3.y };
  } else {
    p0 = { x: ax, y: ay + L.h / 2 };
    p3 = { x: bx, y: by - L.h / 2 };
    const dy = (p3.y - p0.y) * 0.55;
    p1 = { x: p0.x, y: p0.y + dy };
    p2 = { x: p3.x, y: p3.y - dy };
  }
  let len = 0;
  let prev = p0;
  for (let i = 1; i <= 24; i++) {
    const q = bezierPoint(p0, p1, p2, p3, i / 24);
    len += Math.hypot(q.x - prev.x, q.y - prev.y);
    prev = q;
  }
  return { p0, p1, p2, p3, len, d: `M ${p0.x} ${p0.y} C ${p1.x} ${p1.y}, ${p2.x} ${p2.y}, ${p3.x} ${p3.y}` };
};

const Edges = ({ layoutKey }) => {
  const { ramp, t, width, height } = useTimeline();
  return (
    <svg width={width} height={height} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
      <defs>
        <linearGradient id="litEdge" gradientUnits="userSpaceOnUse" x1={0} y1={0} x2={width} y2={height}>
          <stop offset="0" stopColor={C.accent} />
          <stop offset="1" stopColor={C.primary} />
        </linearGradient>
      </defs>
      {EDGES.map(([a, b], i) => {
        const g = geom(a, b, layoutKey);
        const draw = ramp(0.5 + i * 0.12, 1.3 + i * 0.12, theme.ease.inOut);
        const hops = SCHEDULE.hops.filter((h) => h.from === a && h.to === b);
        return (
          <g key={a + b}>
            <path d={g.d} fill="none" stroke={alpha(C.primarySoft, 0.2)} strokeWidth={2} strokeDasharray={g.len} strokeDashoffset={g.len * (1 - draw)} />
            {hops.map((h) => {
              if (t < h.depart) return null;
              const u = ramp(h.depart, h.arrive, theme.ease.inOut);
              const runEnd = RUNS[h.run].end;
              const fade = 1 - ramp(runEnd + 0.8, runEnd + 1.4, theme.ease.in);
              const pts = [0, 0.05, 0.1, 0.15].map((k) => bezierPoint(g.p0, g.p1, g.p2, g.p3, Math.max(0, u - k)));
              return (
                <g key={h.run}>
                  <path
                    d={g.d}
                    fill="none"
                    stroke="url(#litEdge)"
                    strokeWidth={3}
                    strokeLinecap="round"
                    strokeDasharray={g.len}
                    strokeDashoffset={g.len * (1 - u)}
                    opacity={fade}
                  />
                  {u < 1 &&
                    pts.map((pt, k) => (
                      <circle
                        key={k}
                        cx={pt.x}
                        cy={pt.y}
                        r={8 - k * 1.8}
                        fill={k === 0 ? C.white : C.accent}
                        opacity={1 - k * 0.25}
                        style={k === 0 ? { filter: `drop-shadow(0 0 8px ${C.accent})` } : undefined}
                      />
                    ))}
                </g>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
};

const NodeCard = ({ id, layoutKey, i }) => {
  const { sp, ramp, windowed, t } = useTimeline();
  const n = NODES[id];
  const L = LAYOUT[layoutKey];
  const [x, y] = L.pos[id];
  const compact = layoutKey === 'narrow';
  const p = sp(0.1 + i * 0.1, theme.spring.snappy);
  const visits = SCHEDULE.visits.filter((v) => v.node === id);
  const act = Math.max(0, ...visits.map((v) => windowed(v.arrive - 0.05, v.leave + 0.3, 0.15)));
  const firstLeave = visits.length ? visits[0].leave : null;
  const ring = Math.max(0, ...visits.map((v) => (t >= v.arrive ? 1 - ramp(v.arrive, v.arrive + 0.6) : 0)));
  const ringScale = 1 + (1 - ring) * 0.18;

  let sub = n.sub;
  let subColor = C.textDim;
  let working = false;
  if (id === 'ai') {
    const v = [...visits].reverse().find((x) => t >= x.arrive);
    if (v) {
      if (t < v.leave) {
        sub = 'Scoring lead…';
        working = true;
      } else {
        const run = RUNS[v.run];
        sub = `Score ${run.score} · ${run.tier}`;
        subColor = run.score >= 80 ? C.success : C.amber;
      }
    }
  }

  return (
    <div
      style={{
        position: 'absolute',
        left: x - L.w / 2,
        top: y - L.h / 2,
        width: L.w,
        height: L.h,
        ...enter(p, { y: 20, scale: 0.9 }),
      }}
    >
      {ring > 0 && ring < 1 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: 20,
            border: `2px solid ${n.color}`,
            transform: `scale(${ringScale})`,
            opacity: ring * 0.8,
          }}
        />
      )}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          gap: compact ? 12 : 14,
          padding: compact ? '0 14px' : '0 16px',
          borderRadius: 20,
          background: C.panelHi,
          border: `1px solid ${alpha(n.color, 0.25 + act * 0.6)}`,
          boxShadow: act > 0.05 ? glow(n.color, act * 0.45) : `0 20px 40px -20px ${alpha(C.black, 0.9)}`,
        }}
      >
        <IconTile icon={n.icon} color={n.color} size={compact ? 40 : 44} active={act} />
        <div style={{ minWidth: 0 }}>
          <div style={{ fontFamily: theme.fonts.display, fontSize: 18, fontWeight: 700, whiteSpace: 'nowrap' }}>{n.title}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: compact ? 14 : 15, color: subColor, marginTop: 3, whiteSpace: 'nowrap', fontWeight: subColor === C.textDim ? 400 : 600 }}>
            {working && <Spinner size={14} color={n.color} />}
            {sub}
          </div>
        </div>
      </div>
      {firstLeave !== null && (
        <div style={{ position: 'absolute', right: -9, top: -9 }}>
          <Check at={firstLeave} size={24} />
        </div>
      )}
    </div>
  );
};

const Header = ({ compact }) => {
  const { sp } = useTimeline();
  const p = sp(0, theme.spring.smooth);
  return (
    <div
      style={{
        position: 'absolute',
        left: compact ? 28 : 48,
        right: compact ? 28 : 48,
        top: compact ? 28 : 44,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        ...enter(p, { y: -16 }),
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <IconTile icon={Workflow} color={C.primary} size={compact ? 42 : 50} active={1} />
        <div>
          <div style={{ fontFamily: theme.fonts.display, fontSize: compact ? 22 : 26, fontWeight: 800, letterSpacing: '-0.02em' }}>Lead routing</div>
          {!compact && <div style={{ fontSize: 16, color: C.textDim, marginTop: 2 }}>Runs automatically on every new lead</div>}
        </div>
      </div>
      <Pill color={C.success} size={compact ? 14 : 15}>
        <LiveDot />
        Active
      </Pill>
    </div>
  );
};

const RunLog = () => {
  const { sp } = useTimeline();
  return (
    <Panel style={{ left: 48, right: 48, top: 588, height: 84, display: 'flex', alignItems: 'center', ...enter(sp(0.5), { y: 20 }) }}>
      {RUNS.map((run, i) => {
        const p = sp(run.end + 0.15, theme.spring.snappy);
        return (
          <div
            key={run.lead}
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              padding: '0 24px',
              borderLeft: i ? `1px solid ${C.line}` : 'none',
              opacity: p > 0.001 ? 1 : 0.35,
            }}
          >
            {p > 0.001 ? (
              <>
                <Avatar initials={run.initials} size={40} color={run.score >= 80 ? C.success : C.amber} />
                <div style={{ flex: 1, minWidth: 0, ...enter(p, { x: -14, y: 0 }) }}>
                  <div style={{ fontSize: 17, fontWeight: 600, whiteSpace: 'nowrap' }}>
                    {run.lead} <span style={{ color: run.score >= 80 ? C.success : C.amber }}>· {run.tier} {run.score}</span>
                  </div>
                  <div style={{ fontSize: 14, color: C.textDim, whiteSpace: 'nowrap' }}>{run.outcome}</div>
                </div>
                <Check at={run.end + 0.25} size={24} />
              </>
            ) : (
              <div style={{ fontSize: 15, color: C.textFaint }}>Waiting for next lead…</div>
            )}
          </div>
        );
      })}
    </Panel>
  );
};

export const WorkflowAutomation = () => {
  const { wide } = useTimeline();
  const key = wide ? 'wide' : 'narrow';
  return (
    <Stage tint="accent" tint2="indigo">
      <Header compact={!wide} />
      <Edges layoutKey={key} />
      {ORDER.map((id, i) => (
        <NodeCard key={id} id={id} layoutKey={key} i={i} />
      ))}
      {wide ? (
        <RunLog />
      ) : (
        <Toast at={RUNS[1].end + 0.3} icon={Workflow} title="2 leads routed · 0 errors" sub="Hot lead booked, warm lead nurtured" size={0.92} style={{ left: 66, top: 626 }} />
      )}
    </Stage>
  );
};
