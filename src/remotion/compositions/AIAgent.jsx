import { Bot, Database, Mail, FileText, Calendar, MessageSquare, Table2, Sparkles } from 'lucide-react';
import { Stage } from '../components/Stage';
import { EnterPanel, Label, Pill, Check, Spinner, Typed } from '../components/primitives';
import { theme, alpha, glow } from '../theme';
import { useTimeline, enter, clamp01 } from '../lib';

const C = theme.colors;
const CX = 320;
const CY = 297;
const RX = 228;
const RY = 84;
const DONE = 8.7;

const TOOLS = [
  { key: 'crm', icon: Database, label: 'CRM', color: C.primary },
  { key: 'inbox', icon: Mail, label: 'Inbox', color: C.accent },
  { key: 'docs', icon: FileText, label: 'Docs', color: C.indigo },
  { key: 'calendar', icon: Calendar, label: 'Calendar', color: C.success },
  { key: 'chat', icon: MessageSquare, label: 'Team chat', color: C.amber },
  { key: 'sheets', icon: Table2, label: 'Sheets', color: C.primarySoft },
];

const STEPS = [
  { tool: 'crm', text: 'Searching CRM for quiet leads', done: '14 leads with no reply in 5+ days', at: 1.9, end: 3.4 },
  { tool: 'inbox', text: 'Reading every email thread', done: 'Context pulled for all 14 leads', at: 3.5, end: 5.0 },
  { tool: 'docs', text: 'Drafting personal follow-ups', done: '14 drafts written, tone matched', at: 5.1, end: 6.8 },
  { tool: 'calendar', text: 'Scheduling the sends', done: 'Queued for 9:00 AM tomorrow', at: 6.9, end: 8.4 },
];

const toolColor = (key) => TOOLS.find((t) => t.key === key).color;

const useOrbit = () => {
  const { phase } = useTimeline();
  const rot = -0.5 + phase(1 / 6);
  return TOOLS.map((tool, i) => {
    const th = rot + (i / TOOLS.length) * Math.PI * 2;
    const d = Math.sin(th);
    return { ...tool, x: CX + RX * Math.cos(th), y: CY + RY * d, d };
  });
};

const useActive = () => {
  const { windowed } = useTimeline();
  const map = {};
  STEPS.forEach((st) => {
    map[st.tool] = windowed(st.at, st.end + 0.25, 0.2);
  });
  return map;
};

const ToolNode = ({ n, active, appear }) => {
  const k = (n.d + 1) / 2;
  const scale = (0.78 + 0.22 * k) * (1 + active * 0.12);
  return (
    <div
      style={{
        position: 'absolute',
        left: n.x - 27,
        top: n.y - 27,
        width: 54,
        zIndex: n.d > 0 ? 10 : 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        transform: `scale(${scale * appear})`,
        opacity: clamp01(appear * 1.3) * (0.4 + 0.6 * k + active * 0.4),
      }}
    >
      <div
        style={{
          width: 54,
          height: 54,
          borderRadius: 16,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: active > 0.5 ? C.white : n.color,
          background: active > 0.5 ? `linear-gradient(140deg, ${n.color}, ${alpha(n.color, 0.55)})` : C.panelHi,
          border: `1px solid ${alpha(n.color, 0.35 + active * 0.5)}`,
          boxShadow: active > 0 ? glow(n.color, active * 0.6) : `0 12px 30px -12px ${alpha(C.black, 0.8)}`,
        }}
      >
        <n.icon size={26} strokeWidth={2} />
      </div>
      <div
        style={{
          marginTop: 7,
          fontSize: 15,
          fontWeight: 600,
          whiteSpace: 'nowrap',
          color: active > 0.5 ? C.text : C.textDim,
        }}
      >
        {n.label}
      </div>
    </div>
  );
};

const Beams = ({ nodes, active }) => {
  const { frame, s } = useTimeline();
  return (
    <svg width={640} height={720} style={{ position: 'absolute', inset: 0, zIndex: 3, overflow: 'visible' }}>
      <ellipse cx={CX} cy={CY} rx={RX} ry={RY} fill="none" stroke={alpha(C.primarySoft, 0.14)} strokeWidth={1.5} strokeDasharray="3 9" />
      {nodes.map((n) => {
        const a = active[n.key] || 0;
        return (
          <g key={n.key}>
            <line x1={CX} y1={CY} x2={n.x} y2={n.y} stroke={alpha(C.primarySoft, 0.07)} strokeWidth={1.5} />
            {a > 0.01 && (
              <>
                <line x1={CX} y1={CY} x2={n.x} y2={n.y} stroke={n.color} strokeOpacity={0.55 * a} strokeWidth={3} strokeLinecap="round" />
                <line
                  x1={CX}
                  y1={CY}
                  x2={n.x}
                  y2={n.y}
                  stroke={C.white}
                  strokeOpacity={0.7 * a}
                  strokeWidth={2}
                  strokeDasharray="4 14"
                  strokeDashoffset={-frame * 2.2}
                />
                {[0, 0.5].map((off) => {
                  const period = s(0.7);
                  const u = theme.ease.inOut((((frame + off * period) % period) + period) % period / period);
                  return (
                    <circle
                      key={off}
                      cx={CX + (n.x - CX) * u}
                      cy={CY + (n.y - CY) * u}
                      r={5}
                      fill={C.white}
                      opacity={a * (1 - Math.abs(u - 0.5))}
                      style={{ filter: `drop-shadow(0 0 6px ${n.color})` }}
                    />
                  );
                })}
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
};

const Core = ({ busy }) => {
  const { frame, sp, ramp } = useTimeline();
  const p = sp(0.2, theme.spring.bouncy);
  const burst = ramp(DONE, DONE + 0.9);
  const breathe = 1 + Math.sin(frame / 10) * 0.025;
  return (
    <div style={{ position: 'absolute', left: CX - 52, top: CY - 52, width: 104, height: 104, zIndex: 5, transform: `scale(${p * breathe})` }}>
      <div
        style={{
          position: 'absolute',
          inset: -70,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${alpha(C.primary, 0.28 + busy * 0.2)} 0%, transparent 65%)`,
        }}
      />
      <svg width={148} height={148} viewBox="0 0 148 148" style={{ position: 'absolute', left: -22, top: -22, transform: `rotate(${frame * 3}deg)` }}>
        <circle cx={74} cy={74} r={70} fill="none" stroke={alpha(C.primarySoft, 0.5)} strokeWidth={2} strokeDasharray="60 160" strokeLinecap="round" />
        <circle cx={74} cy={74} r={70} fill="none" stroke={alpha(C.accent, 0.5)} strokeWidth={2} strokeDasharray="24 196" strokeDashoffset={-120} strokeLinecap="round" />
      </svg>
      {burst > 0 && burst < 1 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '50%',
            border: `3px solid ${C.success}`,
            transform: `scale(${1 + burst * 1.6})`,
            opacity: 1 - burst,
          }}
        />
      )}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: C.white,
          background: `radial-gradient(circle at 32% 28%, ${C.primarySoft} 0%, ${C.primary} 45%, ${C.indigo} 100%)`,
          boxShadow: glow(C.primary, 0.6 + busy * 0.4),
        }}
      >
        <Bot size={46} strokeWidth={1.9} />
      </div>
    </div>
  );
};

const StepRow = ({ st, i }) => {
  const { sp, frame, s, windowed } = useTimeline();
  const p = sp(0.6 + i * 0.1, theme.spring.snappy);
  const running = frame >= s(st.at) && frame < s(st.end);
  const done = frame >= s(st.end);
  const hl = windowed(st.at, st.end + 0.15, 0.15);
  const color = toolColor(st.tool);
  const tool = TOOLS.find((t) => t.key === st.tool);
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        height: 44,
        padding: '0 14px',
        borderRadius: 12,
        background: alpha(color, 0.12 * hl),
        boxShadow: `inset 3px 0 0 ${alpha(color, hl)}`,
        ...enter(p, { y: 14, x: -10 }),
      }}
    >
      <div style={{ width: 24, display: 'flex', justifyContent: 'center' }}>
        {done ? (
          <Check at={st.end} size={24} color={C.success} />
        ) : running ? (
          <Spinner size={22} color={color} />
        ) : (
          <span style={{ width: 18, height: 18, borderRadius: '50%', border: `2px solid ${C.textFaint}` }} />
        )}
      </div>
      <div
        style={{
          flex: 1,
          fontSize: 18,
          fontWeight: running ? 600 : 500,
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          color: done ? C.text : running ? C.text : C.textFaint,
        }}
      >
        {done ? st.done : `${st.text}${running ? '…' : ''}`}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, fontWeight: 600, color: running || done ? color : C.textFaint }}>
        <tool.icon size={15} strokeWidth={2.2} />
        {tool.label}
      </div>
    </div>
  );
};

export const AIAgent = () => {
  const { t, sp } = useTimeline();
  const nodes = useOrbit();
  const active = useActive();
  const busy = Math.max(...Object.values(active));
  const finished = t >= DONE;
  return (
    <Stage tint="indigo" tint2="primary">
      <EnterPanel at={0} style={{ left: 28, top: 28, width: 584, height: 120 }}>
        <div style={{ padding: '18px 22px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Pill icon={Sparkles} color={C.indigo} size={14}>
              Agent task
            </Pill>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 15, fontWeight: 600, color: finished ? C.success : C.textDim }}>
              {finished ? <Check at={DONE} size={20} /> : t > 1.7 ? <Spinner size={18} /> : null}
              {finished ? 'Done in 6.4s' : t > 1.7 ? 'Working' : 'Planning'}
            </div>
          </div>
          <div style={{ marginTop: 14, fontFamily: theme.fonts.display, fontSize: 22, fontWeight: 600, letterSpacing: '-0.01em', lineHeight: 1.3, whiteSpace: 'nowrap' }}>
            <span style={{ fontFamily: theme.fonts.mono, color: C.textFaint, marginRight: 10 }}>&gt;</span>
            <Typed text="Follow up with every lead that went quiet." from={0.3} dur={1.2} />
          </div>
        </div>
      </EnterPanel>

      <Beams nodes={nodes} active={active} />
      {nodes.map((n, i) => (
        <ToolNode key={n.key} n={n} active={active[n.key] || 0} appear={sp(0.35 + i * 0.08, theme.spring.snappy)} />
      ))}
      <Core busy={busy} />

      <EnterPanel at={0.45} style={{ left: 28, top: 448, width: 584, height: 244 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '16px 22px 8px' }}>
          <Label>Execution plan</Label>
          <Label>4 steps · 4 tools</Label>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, padding: '0 10px' }}>
          {STEPS.map((st, i) => (
            <StepRow key={st.tool} st={st} i={i} />
          ))}
        </div>
      </EnterPanel>
    </Stage>
  );
};
