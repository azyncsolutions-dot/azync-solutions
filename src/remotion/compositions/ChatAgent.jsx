import { Bot, Send, CalendarCheck, Database, BellRing, Sparkles } from 'lucide-react';
import { Stage } from '../components/Stage';
import { Panel, Pill, LiveDot, Check, Typed, TypingDots } from '../components/primitives';
import { theme, alpha, glow } from '../theme';
import { useTimeline, enter, clamp01 } from '../lib';

const C = theme.colors;
const FONT = 19;

const MSGS = [
  { who: 'visitor', at: 0.5, text: 'Do you install heat pumps in Austin?' },
  { who: 'agent', typingFrom: 1.0, at: 1.8, dur: 1.1, text: 'Yes! We install and service heat pumps all over Austin. Is this for a home or a business?' },
  { who: 'visitor', at: 3.5, text: 'Home, about 2,000 sq ft.' },
  {
    who: 'agent',
    typingFrom: 4.0,
    at: 4.6,
    dur: 0.9,
    text: 'Perfect. I can book a free in-home estimate. Which time works?',
    chips: ['Thu · 10:00 AM', 'Fri · 2:00 PM'],
    chipsAt: 5.6,
    pick: 1,
    clickAt: 6.9,
  },
  { who: 'visitor', at: 7.25, text: 'Fri · 2:00 PM' },
  { who: 'card', at: 7.9 },
];

const Row = ({ at, children, align = 'flex-start' }) => {
  const { sp, frame, s } = useTimeline();
  if (frame < s(at)) return null;
  const p = sp(at, theme.spring.snappy);
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: align,
        flexShrink: 0,
        marginTop: 12 * clamp01(p),
        maxHeight: 320 * clamp01(p),
        ...enter(p, { y: 18, scale: 0.95 }),
      }}
    >
      {children}
    </div>
  );
};

const VisitorBubble = ({ m }) => (
  <Row at={m.at} align="flex-end">
    <div
      style={{
        maxWidth: '80%',
        padding: '11px 16px',
        borderRadius: 20,
        borderBottomRightRadius: 6,
        fontSize: FONT,
        lineHeight: 1.4,
        color: C.white,
        background: `linear-gradient(135deg, ${C.primary}, ${C.indigo})`,
        boxShadow: `0 12px 30px -14px ${alpha(C.primary, 0.8)}`,
      }}
    >
      {m.text}
    </div>
  </Row>
);

const Cursor = ({ m }) => {
  const { ramp, windowed } = useTimeline();
  const move = ramp(m.chipsAt + 0.3, m.clickAt - 0.1, theme.ease.inOut);
  const vis = windowed(m.chipsAt + 0.25, m.clickAt + 0.6, 0.2);
  const click = ramp(m.clickAt, m.clickAt + 0.45);
  if (vis <= 0.01) return null;
  const x = 190 * (1 - move) + 70;
  const y = 40 * (1 - move) + 22;
  return (
    <div style={{ position: 'absolute', left: x, top: y, opacity: vis, zIndex: 5, pointerEvents: 'none' }}>
      {click > 0 && click < 1 && (
        <div
          style={{
            position: 'absolute',
            left: -18,
            top: -18,
            width: 36,
            height: 36,
            borderRadius: '50%',
            border: `2px solid ${C.white}`,
            transform: `scale(${0.4 + click * 1.4})`,
            opacity: 1 - click,
          }}
        />
      )}
      <svg width="26" height="30" viewBox="0 0 26 30" style={{ filter: `drop-shadow(0 4px 8px ${alpha(C.black, 0.6)})` }}>
        <path d="M2 2l20 11-9 2.5-4.5 9z" fill={C.white} stroke={C.ink} strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    </div>
  );
};

const Chips = ({ m }) => {
  const { sp, t, windowed } = useTimeline();
  if (t < m.chipsAt) return null;
  const press = windowed(m.clickAt - 0.05, m.clickAt + 0.2, 0.08);
  const picked = t >= m.clickAt;
  return (
    <div style={{ display: 'flex', gap: 10, marginTop: 10 }}>
      {m.chips.map((c, i) => {
        const p = sp(m.chipsAt + i * 0.12, theme.spring.snappy);
        const isPick = i === m.pick;
        const on = isPick && picked;
        return (
          <div
            key={c}
            style={{
              position: 'relative',
              padding: '10px 16px',
              borderRadius: 14,
              fontSize: 16,
              fontWeight: 600,
              whiteSpace: 'nowrap',
              color: on ? C.white : C.primarySoft,
              background: on ? `linear-gradient(135deg, ${C.primary}, ${C.indigo})` : alpha(C.primary, 0.12),
              border: `1px solid ${alpha(C.primary, on ? 0.9 : 0.4)}`,
              boxShadow: on ? glow(C.primary, 0.35) : 'none',
              opacity: clamp01(p * 1.3) * (picked && !isPick ? 0.45 : 1),
              transform: `translateY(${(1 - p) * 12}px) scale(${(0.9 + 0.1 * p) * (isPick ? 1 - press * 0.07 : 1)})`,
            }}
          >
            {c}
            {isPick && <Cursor m={m} />}
          </div>
        );
      })}
    </div>
  );
};

const AgentBubble = ({ m }) => {
  const { t } = useTimeline();
  const typing = t < m.at;
  return (
    <Row at={m.typingFrom}>
      <div
        style={{
          maxWidth: '86%',
          padding: typing ? '12px 18px' : '11px 16px',
          borderRadius: 20,
          borderBottomLeftRadius: 6,
          fontSize: FONT,
          lineHeight: 1.4,
          background: C.panelHi,
          border: `1px solid ${C.lineHi}`,
        }}
      >
        {typing ? <TypingDots /> : <Typed text={m.text} from={m.at} dur={m.dur} />}
      </div>
      {m.chips && <Chips m={m} />}
    </Row>
  );
};

const BookedCard = ({ at }) => {
  const { ramp, sp, t } = useTimeline();
  const score = ramp(at + 0.4, at + 1.4, theme.ease.inOut);
  return (
    <Row at={at}>
      <div
        style={{
          width: '88%',
          padding: 18,
          borderRadius: 20,
          background: `linear-gradient(160deg, ${alpha(C.success, 0.16)}, ${alpha(C.panelHi, 0.9)} 60%)`,
          border: `1px solid ${alpha(C.success, 0.45)}`,
          boxShadow: glow(C.success, 0.2),
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 14,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: C.success,
              background: alpha(C.success, 0.18),
            }}
          >
            <CalendarCheck size={24} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 20 }}>Estimate booked</div>
            <div style={{ fontSize: 15, color: C.textDim, marginTop: 2 }}>Friday · 2:00 PM · Free in-home visit</div>
          </div>
          <Check at={at + 0.2} size={28} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 16, fontSize: 14, color: C.textDim }}>
          <span>Lead score</span>
          <span style={{ color: C.success, fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>{Math.round(score * 92)} · Hot</span>
        </div>
        <div style={{ height: 8, borderRadius: 99, background: alpha(C.white, 0.08), marginTop: 8, overflow: 'hidden' }}>
          <div style={{ width: `${score * 92}%`, height: '100%', borderRadius: 99, background: `linear-gradient(90deg, ${C.accent}, ${C.success})` }} />
        </div>
        <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
          {[
            [Database, 'Synced to CRM', at + 1.2],
            [BellRing, 'Reminder scheduled', at + 1.45],
          ].map(([Icon, label, a]) =>
            t >= a ? (
              <Pill key={label} icon={Icon} color={C.primary} size={13} style={enter(sp(a, theme.spring.snappy), { y: 8, scale: 0.8 })}>
                {label}
              </Pill>
            ) : null,
          )}
        </div>
      </div>
    </Row>
  );
};

export const ChatAgent = () => {
  const { sp } = useTimeline();
  const p = sp(0, theme.spring.smooth);
  return (
    <Stage tint="indigo" tint2="accent">
      <Panel style={{ left: 32, top: 28, width: 576, height: 664, ...enter(p, { y: 30 }) }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '16px 20px', borderBottom: `1px solid ${C.line}` }}>
          <div
            style={{
              width: 46,
              height: 46,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: C.white,
              background: `radial-gradient(circle at 32% 28%, ${C.primarySoft}, ${C.primary} 45%, ${C.indigo})`,
              boxShadow: glow(C.primary, 0.35),
            }}
          >
            <Bot size={24} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 20 }}>AZync Assistant</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: C.textDim, marginTop: 3 }}>
              <LiveDot size={8} /> Online · replies in seconds
            </div>
          </div>
          <Pill icon={Sparkles} color={C.accent} size={13}>
            AI agent
          </Pill>
        </div>

        <div
          style={{
            position: 'absolute',
            top: 79,
            bottom: 72,
            left: 0,
            right: 0,
            padding: '0 20px 14px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            overflow: 'hidden',
            maskImage: 'linear-gradient(180deg, transparent 0%, black 16%)',
            WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, black 16%)',
          }}
        >
          {MSGS.map((m) =>
            m.who === 'visitor' ? (
              <VisitorBubble key={m.at} m={m} />
            ) : m.who === 'agent' ? (
              <AgentBubble key={m.at} m={m} />
            ) : (
              <BookedCard key={m.at} at={m.at} />
            ),
          )}
        </div>

        <div style={{ position: 'absolute', left: 16, right: 16, bottom: 14, display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              flex: 1,
              height: 46,
              borderRadius: 14,
              padding: '0 16px',
              display: 'flex',
              alignItems: 'center',
              fontSize: 16,
              color: C.textFaint,
              background: alpha(C.white, 0.05),
              border: `1px solid ${C.line}`,
            }}
          >
            Type a message…
          </div>
          <div
            style={{
              width: 46,
              height: 46,
              borderRadius: 14,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: C.white,
              background: `linear-gradient(135deg, ${C.primary}, ${C.indigo})`,
            }}
          >
            <Send size={20} />
          </div>
        </div>
      </Panel>
    </Stage>
  );
};
