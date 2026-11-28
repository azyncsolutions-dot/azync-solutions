import { Sequence } from 'remotion';
import { Search, Sparkles, Send, Globe, Mail, Reply, Gauge, Clock, ShieldCheck } from 'lucide-react';
import { Stage } from '../components/Stage';
import { Panel, Label, Pill, Check, Spinner, Typed, Toast } from '../components/primitives';
import { theme, alpha, glow } from '../theme';
import { useTimeline, enter, clamp01, mix } from '../lib';

const C = theme.colors;
const STAGES = [
  { label: 'Find & clean', icon: Search, at: 0 },
  { label: 'AI writes', icon: Sparkles, at: 3.4 },
  { label: 'Auto-sends', icon: Send, at: 7.0 },
];

/* ---------- header stepper ---------- */
const Stepper = () => {
  const { sp, t } = useTimeline();
  const p = sp(0, theme.spring.smooth);
  const idx = sp(STAGES[1].at, theme.spring.glide) + sp(STAGES[2].at, theme.spring.glide);
  const chipW = 560 / 3;
  return (
    <Panel style={{ left: 28, top: 28, width: 584, height: 72, ...enter(p, { y: -20 }) }}>
      <div
        style={{
          position: 'absolute',
          top: 12,
          left: 12 + idx * chipW,
          width: chipW,
          height: 48,
          borderRadius: 14,
          background: `linear-gradient(135deg, ${alpha(C.primary, 0.9)}, ${alpha(C.indigo, 0.9)})`,
          boxShadow: glow(C.primary, 0.35),
        }}
      />
      <div style={{ position: 'absolute', inset: '12px 12px', display: 'flex' }}>
        {STAGES.map((st, i) => {
          const done = i < Math.round(idx) && t >= STAGES[i + 1]?.at;
          const current = Math.round(idx) === i;
          return (
            <div
              key={st.label}
              style={{
                width: chipW,
                height: 48,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 10,
                fontSize: 16,
                fontWeight: 700,
                color: current ? C.white : done ? C.text : C.textFaint,
              }}
            >
              {done ? (
                <Check at={STAGES[i + 1].at} size={22} />
              ) : (
                <span
                  style={{
                    width: 22,
                    height: 22,
                    borderRadius: '50%',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 12,
                    fontFamily: theme.fonts.mono,
                    background: current ? alpha(C.white, 0.22) : alpha(C.white, 0.06),
                  }}
                >
                  {i + 1}
                </span>
              )}
              {st.label}
            </div>
          );
        })}
      </div>
    </Panel>
  );
};

/* ---------- scene shell: entrance + fast exit ---------- */
const SceneShell = ({ dur, last, children }) => {
  const { sp, ramp } = useTimeline();
  const p = sp(0.05, theme.spring.smooth);
  const q = last ? 0 : ramp(dur - 0.3, dur, theme.ease.in);
  return (
    <div
      style={{
        position: 'absolute',
        left: 28,
        right: 28,
        top: 116,
        bottom: 28,
        opacity: clamp01(p * 1.25) * (1 - q),
        transform: `translate3d(0, ${(1 - p) * 34 - q * 26}px, 0) scale(${mix(p, 0.95, 1) * (1 - q * 0.03)})`,
      }}
    >
      {children}
    </div>
  );
};

const Scene = ({ from, to, last, children }) => {
  const { fps } = useTimeline();
  return (
    <Sequence from={Math.round(from * fps)} durationInFrames={Math.round((to - from) * fps)} layout="none">
      <SceneShell dur={to - from} last={last}>
        {children}
      </SceneShell>
    </Sequence>
  );
};

const PanelHead = ({ icon: Icon, title, right }) => (
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 22px 6px' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 19 }}>
      <Icon size={19} color={C.primarySoft} />
      {title}
    </div>
    {right}
  </div>
);

/* ---------- scene 1: find & clean ---------- */
const LEADS = [
  { co: 'Summit Air HVAC', email: 'mike@summitair.co' },
  { co: 'Peak Comfort Air', email: 'sam@peakcomfort.com' },
  { co: 'Old Mill Heating', email: 'info@oldmillheat.net', dead: true },
  { co: 'Northside Heating', email: 'jen@northsidehvac.com' },
  { co: 'Copper Pipe Pros', email: 'tom@copperpipe.co' },
  { co: 'Bright Air Co.', email: 'ana@brightair.co' },
];

const LeadRow = ({ lead, i }) => {
  const { sp, frame, s, ramp } = useTimeline();
  const p = sp(0.15 + i * 0.08, theme.spring.snappy);
  const vAt = 0.8 + i * 0.22;
  const verified = frame >= s(vAt);
  const v = sp(vAt, theme.spring.bouncy);
  const gone = lead.dead ? ramp(vAt + 0.7, vAt + 1.1, theme.ease.in) : 0;
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        padding: '0 16px',
        height: 60 * (1 - gone),
        marginTop: 8 * (1 - gone),
        borderRadius: 14,
        overflow: 'hidden',
        background: alpha(C.white, 0.035),
        border: `1px solid ${lead.dead && verified ? alpha(C.alert, 0.4) : C.line}`,
        ...enter(p, { y: 16 }),
        opacity: clamp01(p * 1.25) * (1 - gone),
      }}
    >
      <div
        style={{
          width: 36,
          height: 36,
          borderRadius: 10,
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: alpha(C.primary, 0.14),
          color: C.primarySoft,
        }}
      >
        <Globe size={18} />
      </div>
      <div style={{ flex: 1, minWidth: 0, textDecoration: lead.dead && verified ? 'line-through' : 'none', opacity: lead.dead && verified ? 0.55 : 1 }}>
        <div style={{ fontSize: 18, fontWeight: 600, whiteSpace: 'nowrap' }}>{lead.co}</div>
        <div style={{ fontSize: 14, color: C.textDim, fontFamily: theme.fonts.mono, marginTop: 2 }}>{lead.email}</div>
      </div>
      {verified ? (
        <Pill color={lead.dead ? C.alert : C.success} size={13} style={enter(v, { y: 6, scale: 0.6 })}>
          {lead.dead ? 'Dead domain' : 'Verified'}
        </Pill>
      ) : (
        <Spinner size={20} color={C.textDim} />
      )}
    </div>
  );
};

const SceneFind = () => {
  const { ramp } = useTimeline();
  const scan = ramp(0.5, 2.4, theme.ease.inOut);
  return (
    <Panel style={{ inset: 0 }}>
      <PanelHead icon={Search} title="Lead list" right={<Label>6 found · 5 verified</Label>} />
      <div style={{ padding: '4px 18px', position: 'relative' }}>
        {LEADS.map((l, i) => (
          <LeadRow key={l.co} lead={l} i={i} />
        ))}
      </div>
      {scan > 0 && scan < 1 && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 70 + scan * 420,
            height: 2,
            background: `linear-gradient(90deg, transparent, ${C.accent}, transparent)`,
            boxShadow: glow(C.accent, 0.4),
          }}
        />
      )}
    </Panel>
  );
};

/* ---------- scene 2: research & write ---------- */
const SceneWrite = () => {
  const { sp, ramp, t } = useTimeline();
  const scan = ramp(0.2, 1.1, theme.ease.inOut);
  const hl = ramp(1.0, 1.45);
  const found = t >= 1.4;
  return (
    <>
      <Panel style={{ left: 0, right: 0, top: 0, height: 250 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 18px', borderBottom: `1px solid ${C.line}` }}>
          <div style={{ display: 'flex', gap: 6 }}>
            {[C.alert, C.amber, C.success].map((c) => (
              <span key={c} style={{ width: 10, height: 10, borderRadius: '50%', background: alpha(c, 0.7) }} />
            ))}
          </div>
          <div
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '6px 12px',
              borderRadius: 10,
              background: alpha(C.white, 0.05),
              fontFamily: theme.fonts.mono,
              fontSize: 14,
              color: C.textDim,
            }}
          >
            <Globe size={14} /> summitair.co
          </div>
          {found ? (
            <Pill color={C.success} size={13} icon={Sparkles} style={enter(sp(1.4, theme.spring.bouncy), { scale: 0.6, y: 4 })}>
              Insight found
            </Pill>
          ) : (
            <Pill color={C.primary} size={13}>
              <Spinner size={14} /> AI reading
            </Pill>
          )}
        </div>
        <div style={{ padding: '18px 22px', position: 'relative' }}>
          <Label size={12} color={C.accent}>
            Summit Air HVAC
          </Label>
          <div style={{ fontFamily: theme.fonts.display, fontSize: 24, fontWeight: 800, marginTop: 6, letterSpacing: '-0.02em' }}>
            Denver&apos;s heating &amp; cooling team since 2009
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
            {['Furnace repair', 'AC install', 'Duct cleaning'].map((x) => (
              <span key={x} style={{ fontSize: 13, padding: '5px 10px', borderRadius: 8, background: alpha(C.white, 0.06), color: C.textDim }}>
                {x}
              </span>
            ))}
          </div>
          <div style={{ position: 'relative', marginTop: 14, padding: '10px 12px', borderRadius: 10, background: alpha(C.white, 0.04), overflow: 'hidden' }}>
            <div
              style={{
                position: 'absolute',
                inset: 0,
                width: `${hl * 100}%`,
                background: `linear-gradient(90deg, ${alpha(C.accent, 0.22)}, ${alpha(C.accent, 0.1)})`,
                borderRight: hl > 0 && hl < 1 ? `2px solid ${C.accent}` : 'none',
              }}
            />
            <div style={{ position: 'relative', fontSize: 16 }}>
              <span style={{ fontFamily: theme.fonts.mono, fontSize: 12, color: C.amber, marginRight: 10 }}>NEWS</span>
              We just opened a second location in Aurora!
            </div>
          </div>
          {scan > 0 && scan < 1 && (
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: scan * 170,
                height: 40,
                background: `linear-gradient(180deg, transparent, ${alpha(C.primary, 0.25)}, transparent)`,
                borderBottom: `2px solid ${alpha(C.primarySoft, 0.7)}`,
              }}
            />
          )}
        </div>
      </Panel>

      <Panel hi style={{ left: 0, right: 0, top: 266, bottom: 0, ...enter(sp(1.3, theme.spring.smooth), { y: 30 }) }}>
        <PanelHead
          icon={Mail}
          title="New email · Mike"
          right={
            <Pill icon={Sparkles} color={C.accent} size={13}>
              Written by AI
            </Pill>
          }
        />
        <div style={{ padding: '8px 22px' }}>
          <div style={{ fontSize: 15, color: C.textDim }}>
            Subject:{' '}
            <span style={{ color: C.text, fontWeight: 600 }}>
              <Typed text="Your new Aurora location" from={1.5} dur={0.4} caret={false} />
            </span>
          </div>
          <div style={{ marginTop: 12, fontSize: 18, lineHeight: 1.55, color: C.text }}>
            <Typed
              from={1.9}
              dur={1.25}
              parts={[
                { t: 'Hi Mike, saw Summit Air just opened a second location in ' },
                { t: 'Aurora', hl: true },
                { t: '. Congrats! A second crew usually means more after-hours calls. Worth a quick look at how we catch them?' },
              ]}
            />
          </div>
        </div>
      </Panel>
    </>
  );
};

/* ---------- scene 3: send on autopilot ---------- */
const SENDS = [
  { time: '09:21', co: 'Summit Air HVAC' },
  { time: '09:26', co: 'Peak Comfort Air' },
  { time: '09:34', co: 'Northside Heating' },
  { time: '09:41', co: 'Copper Pipe Pros' },
];

const GaugeCard = () => {
  const { sp, ramp } = useTimeline();
  const g = ramp(0.3, 2.6, theme.ease.inOut);
  const sent = Math.round(g * 11);
  const R = 62;
  const len = Math.PI * R;
  return (
    <Panel style={{ left: 0, top: 0, width: 284, height: 200, ...enter(sp(0.05), { y: 20 }) }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '16px 18px 0', fontSize: 15, fontWeight: 700 }}>
        <Gauge size={17} color={C.primarySoft} /> Daily limit
      </div>
      <svg width={284} height={110} viewBox="0 0 284 110" style={{ position: 'absolute', top: 44 }}>
        <path d={`M ${142 - R} 96 A ${R} ${R} 0 0 1 ${142 + R} 96`} fill="none" stroke={alpha(C.white, 0.08)} strokeWidth={12} strokeLinecap="round" />
        <path
          d={`M ${142 - R} 96 A ${R} ${R} 0 0 1 ${142 + R} 96`}
          fill="none"
          stroke="url(#gg)"
          strokeWidth={12}
          strokeLinecap="round"
          strokeDasharray={len}
          strokeDashoffset={len * (1 - g * (11 / 40))}
        />
        <defs>
          <linearGradient id="gg" x1="0" x2="1">
            <stop offset="0" stopColor={C.primary} />
            <stop offset="1" stopColor={C.accent} />
          </linearGradient>
        </defs>
      </svg>
      <div style={{ position: 'absolute', top: 100, width: '100%', textAlign: 'center', fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 34, fontVariantNumeric: 'tabular-nums' }}>
        {sent}
      </div>
      <div style={{ position: 'absolute', top: 158, width: '100%', textAlign: 'center', fontSize: 14, color: C.textDim }}>
        of 40 per inbox, per day
      </div>
    </Panel>
  );
};

const TimingCard = () => {
  const { sp } = useTimeline();
  const gaps = ['4m', '7m', '3m', '9m'];
  const xs = [26, 76, 162, 200, 254];
  return (
    <Panel style={{ left: 300, top: 0, width: 284, height: 200, ...enter(sp(0.12), { y: 20 }) }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '16px 18px 0', fontSize: 15, fontWeight: 700 }}>
        <Clock size={17} color={C.primarySoft} /> Human-like timing
      </div>
      <div style={{ position: 'absolute', left: 20, right: 20, top: 104, height: 2, background: alpha(C.white, 0.1) }} />
      {xs.map((x, i) => {
        const p = sp(0.4 + i * 0.35, theme.spring.bouncy);
        return (
          <div
            key={x}
            style={{
              position: 'absolute',
              left: x - 16,
              top: 88,
              width: 32,
              height: 32,
              borderRadius: 10,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: `linear-gradient(140deg, ${C.primary}, ${C.indigo})`,
              color: C.white,
              transform: `scale(${p})`,
              opacity: clamp01(p * 1.4),
            }}
          >
            <Mail size={16} />
          </div>
        );
      })}
      {gaps.map((g, i) => (
        <div
          key={g + i}
          style={{
            position: 'absolute',
            left: (xs[i] + xs[i + 1]) / 2 - 20,
            width: 40,
            textAlign: 'center',
            top: 132,
            fontFamily: theme.fonts.mono,
            fontSize: 13,
            color: C.textDim,
            opacity: clamp01(sp(0.6 + i * 0.35) * 1.3),
          }}
        >
          {g}
        </div>
      ))}
      <div style={{ position: 'absolute', bottom: 14, width: '100%', textAlign: 'center', fontSize: 13, color: C.textFaint }}>Random gaps, never a blast</div>
    </Panel>
  );
};

const SendRow = ({ row, i }) => {
  const { sp } = useTimeline();
  const at = 0.6 + i * 0.45;
  const p = sp(at, theme.spring.snappy);
  if (p <= 0.001) return null;
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        height: 46,
        padding: '0 16px',
        marginTop: 6,
        borderRadius: 12,
        background: alpha(C.white, 0.035),
        ...enter(p, { y: 14, x: -12 }),
      }}
    >
      <span style={{ fontFamily: theme.fonts.mono, fontSize: 14, color: C.textFaint }}>{row.time}</span>
      <span style={{ flex: 1, fontSize: 17, fontWeight: 600 }}>{row.co}</span>
      <span style={{ fontSize: 13, color: C.textDim }}>Personalized</span>
      <Check at={at + 0.25} size={22} />
    </div>
  );
};

const SceneSend = () => (
  <>
    <GaugeCard />
    <TimingCard />
    <Panel style={{ left: 0, right: 0, top: 216, bottom: 0 }}>
      <PanelHead
        icon={Send}
        title="Send log"
        right={
          <Pill icon={ShieldCheck} color={C.success} size={13}>
            Every send logged
          </Pill>
        }
      />
      <div style={{ padding: '2px 16px' }}>
        {SENDS.map((r, i) => (
          <SendRow key={r.time} row={r} i={i} />
        ))}
      </div>
    </Panel>
    <Toast at={3.0} icon={Reply} title="3 new replies" sub="Moved to your inbox" size={0.9} style={{ right: 16, bottom: 14 }} />
  </>
);

export const OutreachEngine = () => (
  <Stage tint="primary" tint2="accent">
    <Scene from={0} to={STAGES[1].at}>
      <SceneFind />
    </Scene>
    <Scene from={STAGES[1].at} to={STAGES[2].at}>
      <SceneWrite />
    </Scene>
    <Scene from={STAGES[2].at} to={12} last>
      <SceneSend />
    </Scene>
    <Stepper />
  </Stage>
);
