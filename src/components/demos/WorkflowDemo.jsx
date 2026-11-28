import { useId, useState } from 'react';
import { UserPlus, Sparkles, CalendarCheck, BellRing, MessageSquareText, Database } from 'lucide-react';
import { DemoRoot, CheckBadge, Spinner, FitBox, Segmented } from './kit';
import { useDemo } from './useDemo';
import { cn } from '../../utils/cn';

const NODES = {
  trigger: { icon: UserPlus, title: 'New lead' },
  ai: { icon: Sparkles, title: 'AI score' },
  book: { icon: CalendarCheck, title: 'Book visit' },
  notify: { icon: BellRing, title: 'Alert team' },
  nurture: { icon: MessageSquareText, title: 'Nurture' },
  crm: { icon: Database, title: 'Update CRM', short: 'Sync CRM' },
};

const LAYOUTS = {
  wide: {
    w: 820,
    h: 300,
    node: [150, 64],
    pos: { trigger: [100, 150], ai: [300, 150], book: [520, 64], notify: [716, 64], nurture: [520, 236], crm: [716, 236] },
    dir: 'h',
  },
  narrow: {
    w: 330,
    h: 340,
    node: [152, 58],
    pos: { trigger: [165, 34], ai: [165, 124], book: [82, 216], nurture: [248, 216], notify: [82, 306], crm: [248, 306] },
    dir: 'v',
  },
};

const RUNS = {
  hot: { lead: 'Sarah M.', initials: 'SM', score: 92, path: ['trigger', 'ai', 'book', 'notify'], outcome: 'Booked for Tue 9:00 AM' },
  warm: { lead: 'Tom R.', initials: 'TR', score: 54, path: ['trigger', 'ai', 'nurture', 'crm'], outcome: 'Added to a 5-day follow-up' },
};
const EDGES = [
  ['trigger', 'ai'],
  ['ai', 'book'],
  ['book', 'notify'],
  ['ai', 'nurture'],
  ['nurture', 'crm'],
];
// 0 lead arrives · 1 → AI · 2 scoring · 3 → branch · 4 → final · 5 done
const DURATIONS = [900, 750, 1200, 750, 750, 2600];

const edgePath = (L, a, b) => {
  const [ax, ay] = L.pos[a];
  const [bx, by] = L.pos[b];
  if (L.dir === 'h') {
    const dx = (bx - ax) * 0.5;
    return `M ${ax} ${ay} C ${ax + dx} ${ay}, ${bx - dx} ${by}, ${bx} ${by}`;
  }
  const dy = (by - ay) * 0.5;
  return `M ${ax} ${ay} C ${ax} ${ay + dy}, ${bx} ${by - dy}, ${bx} ${by}`;
};

const WorkflowDemo = ({ wide = false, debugStep }) => {
  const [type, setType] = useState('hot');
  const [rootRef, demo] = useDemo({
    length: DURATIONS.length,
    durations: DURATIONS,
    hold: 2200,
    onCycle: () => setType((t) => (t === 'hot' ? 'warm' : 'hot')),
    debugStep,
  });
  const gid = `wf${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const { step, run } = demo;
  const R = RUNS[type];
  const L = LAYOUTS[wide ? 'wide' : 'narrow'];
  const key = `${run}-${type}`;
  const hot = R.score >= 80;

  const hopAt = { 1: 0, 3: 1, 4: 2 };
  const hop = hopAt[step];
  const reached = step >= 4 ? 4 : step >= 3 ? 3 : step >= 1 ? 2 : 1;
  const lit = new Set(R.path.slice(1, reached).map((n, i) => `${R.path[i]}-${n}`));
  const activeNode = step === 0 ? 'trigger' : step === 2 ? 'ai' : hop !== undefined ? R.path[hop + 1] : null;

  const send = (t) => {
    setType(t);
    demo.restart();
  };

  return (
    <DemoRoot rootRef={rootRef} active={demo.active} label="Lead routing workflow demo">
      <div className="flex h-full flex-col gap-2 p-4 sm:p-5">
        <div className={cn('flex items-center', wide ? 'justify-between' : 'justify-center')}>
          {wide && <span className="text-[12px] font-semibold text-slate-500">Send a lead through the workflow:</span>}
          <Segmented
            options={[
              { id: 'hot', label: 'Hot lead' },
              { id: 'warm', label: 'Warm lead' },
            ]}
            value={type}
            onChange={send}
          />
        </div>

        <FitBox width={L.w} height={L.h} className="min-h-0 flex-1">
          <svg width={L.w} height={L.h} className="absolute inset-0 overflow-visible" aria-hidden="true">
            <defs>
              <linearGradient id={gid} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={L.w} y2={L.h}>
                <stop offset="0" stopColor="#106DFF" />
                <stop offset="1" stopColor="#4517EA" />
              </linearGradient>
            </defs>
            {EDGES.map(([a, b]) => {
              const d = edgePath(L, a, b);
              return (
                <g key={`${a}-${b}`}>
                  <path d={d} fill="none" stroke="#D5DDEE" strokeWidth="2" strokeDasharray="5 6" />
                  {lit.has(`${a}-${b}`) && (
                    <path
                      key={key}
                      d={d}
                      fill="none"
                      stroke={`url(#${gid})`}
                      strokeWidth="3"
                      strokeLinecap="round"
                      pathLength="1"
                      strokeDasharray="1"
                      style={{ animation: 'demo-trace 0.7s cubic-bezier(0.45, 0, 0.55, 1) both' }}
                    />
                  )}
                </g>
              );
            })}
          </svg>

          {hop !== undefined && (
            <span
              key={`${key}-p${hop}`}
              className="pointer-events-none absolute left-0 top-0 z-20 flex h-7 w-7 items-center justify-center rounded-full bg-white text-[9px] font-bold text-az-blue shadow-[0_6px_16px_-4px_rgba(16,109,255,0.6)] ring-2 ring-az-blue"
              style={{
                offsetPath: `path('${edgePath(L, R.path[hop], R.path[hop + 1])}')`,
                offsetRotate: '0deg',
                animation: 'demo-move 0.7s cubic-bezier(0.45, 0, 0.55, 1) both',
              }}
            >
              {R.initials}
            </span>
          )}

          {Object.entries(NODES).map(([id, n]) => {
            const [x, y] = L.pos[id];
            const [nw, nh] = L.node;
            const onPath = R.path.indexOf(id);
            const active = activeNode === id;
            const done = step >= 1 && onPath >= 0 && onPath < reached && !active;
            const dim = onPath < 0 && step >= 3;
            return (
              <div
                key={id}
                className={cn(
                  'absolute flex items-center gap-2.5 rounded-2xl bg-white px-3 ring-1 transition-all duration-300',
                  active ? 'z-10 scale-105 ring-2 ring-az-blue shadow-[0_14px_30px_-12px_rgba(16,109,255,0.55)]' : 'ring-az-line shadow-[0_8px_22px_-16px_rgba(16,64,180,0.45)]',
                  dim && 'opacity-40',
                )}
                style={{ left: x - nw / 2, top: y - nh / 2, width: nw, height: nh }}
              >
                <span
                  className={cn(
                    'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors duration-300',
                    active || done ? 'bg-azync text-white' : 'bg-slate-100 text-slate-500',
                  )}
                >
                  {id === 'ai' && step === 2 ? <Spinner className="border-white/40 border-t-white" /> : <n.icon size={17} />}
                </span>
                <span className="truncate text-[13px] font-bold text-az-ink">{!wide && n.short ? n.short : n.title}</span>
                {id === 'ai' && step >= 3 && (
                  <span
                    key={key}
                    className={cn(
                      'demo-pop absolute -right-2 -top-2.5 rounded-full px-2 py-0.5 text-[11px] font-extrabold text-white shadow-md',
                      hot ? 'bg-emerald-500' : 'bg-amber-500',
                    )}
                  >
                    {R.score}
                  </span>
                )}
                {done && id !== 'ai' && <CheckBadge key={key} size={18} className="absolute -right-2 -top-2 ring-2 ring-white" />}
              </div>
            );
          })}
        </FitBox>

        <div className="demo-panel flex h-11 items-center gap-2.5 px-3">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[10px] font-bold text-slate-600">{R.initials}</span>
          {step >= 5 ? (
            <span key={key} className="demo-in flex min-w-0 flex-1 items-center gap-2 text-[13px]">
              <span className="truncate font-semibold text-az-ink">{R.outcome}</span>
              <CheckBadge size={18} className="ml-auto" />
            </span>
          ) : (
            <span className="flex flex-1 items-center gap-2 text-[13px] text-slate-500">
              Routing {R.lead}
              <Spinner className="ml-auto" />
            </span>
          )}
        </div>
      </div>
    </DemoRoot>
  );
};

export default WorkflowDemo;
