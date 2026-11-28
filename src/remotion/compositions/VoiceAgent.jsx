import { PhoneIncoming, Phone, Mic, MapPin, Flame, CalendarCheck, MessageSquareText, Wrench, Sparkles } from 'lucide-react';
import { Stage } from '../components/Stage';
import { EnterPanel, Label, Pill, LiveDot, Check, Typed, Waveform, Avatar, IconTile, Toast, Skeleton } from '../components/primitives';
import { theme, alpha, glow } from '../theme';
import { useTimeline, enter, clamp01, clock } from '../lib';

const C = theme.colors;
const ANSWER = 1.2;
const TOAST = 10.4;

const LINES = [
  { who: 'riley', at: 1.5, dur: 1.7, text: 'Thanks for calling Northside Heating & Air, this is Riley. How can I help?' },
  { who: 'caller', at: 3.6, dur: 1.1, text: "Our AC quit and it's 94° inside. We have a newborn." },
  { who: 'riley', at: 5.1, dur: 1.6, text: "I'm so sorry. I'm flagging this as an emergency. What's the address?" },
  { who: 'caller', at: 7.1, dur: 0.8, text: '4120 Oak Ridge Drive, Austin.' },
  { who: 'riley', at: 8.3, dur: 1.5, text: 'Done. A technician will be there by 2:30 PM today. Texting you now.' },
];

const FIELDS = [
  { icon: Wrench, label: 'Issue', value: 'AC not cooling · 94°F', short: 'AC not cooling', at: 4.8 },
  { icon: Flame, label: 'Priority', value: 'Emergency', at: 5.6, tone: 'alert' },
  { icon: MapPin, label: 'Address', value: '4120 Oak Ridge Dr', at: 8.0 },
  { icon: CalendarCheck, label: 'Booked', value: 'Today · 2:30 PM', short: 'Today 2:30 PM', at: 9.8, tone: 'success' },
];

const useSpeech = () => {
  const { windowed } = useTimeline();
  let level = 0;
  let who = null;
  LINES.forEach((l) => {
    const w = windowed(l.at, l.at + l.dur + 0.2, 0.2);
    if (w > level) {
      level = w;
      who = l.who;
    }
  });
  return { level, who };
};

const CallOrb = ({ size }) => {
  const { frame, s, sp, ramp } = useTimeline();
  const ringing = 1 - ramp(ANSWER - 0.1, ANSWER + 0.25);
  const pop = sp(ANSWER, theme.spring.bouncy);
  const { level, who } = useSpeech();
  const c = who === 'caller' ? C.accent : C.primary;
  const shake = Math.sin(frame * 1.7) * 14 * ringing;
  const breathe = 1 + Math.sin(frame / 4) * 0.035 * level;
  return (
    <div style={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
      {[0, 1, 2].map((i) => {
        const period = s(1.2);
        const e = theme.ease.out(((frame + i * s(0.4)) % period) / period);
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: '50%',
              border: `2px solid ${alpha(C.primarySoft, 0.6)}`,
              transform: `scale(${1 + e * 0.85})`,
              opacity: (1 - e) * 0.7 * ringing,
            }}
          />
        );
      })}
      <div
        style={{
          position: 'absolute',
          inset: -size * 0.35,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${alpha(c, 0.4 * level)} 0%, transparent 65%)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: C.white,
          background: `radial-gradient(circle at 32% 28%, ${C.primarySoft} 0%, ${C.primary} 42%, ${C.indigo} 100%)`,
          boxShadow: `${glow(C.primary, 0.5 + level * 0.7)}, inset 0 -10px 30px ${alpha(C.black, 0.25)}`,
          transform: `scale(${(0.92 + 0.08 * Math.min(pop, 1.15)) * breathe})`,
        }}
      >
        <div style={{ position: 'absolute', opacity: ringing, transform: `rotate(${shake}deg)` }}>
          <PhoneIncoming size={size * 0.36} strokeWidth={2} />
        </div>
        <div style={{ position: 'absolute', opacity: 1 - ringing, transform: `scale(${0.6 + 0.4 * (1 - ringing)})` }}>
          <Mic size={size * 0.34} strokeWidth={2} />
        </div>
      </div>
    </div>
  );
};

const useCallStatus = () => {
  const { t } = useTimeline();
  const { level, who } = useSpeech();
  const answered = t >= ANSWER;
  let status = 'Incoming call…';
  if (answered) status = level > 0.3 ? (who === 'riley' ? 'Riley speaking' : 'Listening to caller') : 'On call';
  if (t >= 10.1) status = 'Call wrapped · job booked';
  return { answered, status, time: clock(t - ANSWER), level, who };
};

const CallHeader = ({ size = 15 }) => {
  const { answered, time } = useCallStatus();
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
      <Pill icon={Phone} color={answered ? C.success : C.primary} size={size}>
        {answered ? 'Live call' : 'Inbound call'}
      </Pill>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          fontFamily: theme.fonts.mono,
          fontSize: size + 3,
          color: C.textDim,
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        {answered && <LiveDot color={C.alert} />}
        {time}
      </div>
    </div>
  );
};

const Bubble = ({ line, size }) => {
  const { sp, frame, s } = useTimeline();
  if (frame < s(line.at - 0.2)) return null;
  const p = sp(line.at - 0.2, theme.spring.snappy);
  const riley = line.who === 'riley';
  const c = riley ? C.primary : C.accent;
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: riley ? 'flex-start' : 'flex-end',
        flexShrink: 0,
        marginTop: 12 * clamp01(p),
        maxHeight: 240 * clamp01(p),
        ...enter(p, { y: 18, scale: 0.96 }),
      }}
    >
      <div
        style={{
          maxWidth: '86%',
          padding: `${size * 0.55}px ${size * 0.8}px`,
          borderRadius: 18,
          borderTopLeftRadius: riley ? 6 : 18,
          borderTopRightRadius: riley ? 18 : 6,
          background: alpha(c, riley ? 0.16 : 0.1),
          border: `1px solid ${alpha(c, 0.3)}`,
        }}
      >
        <div
          style={{
            fontSize: size * 0.62,
            fontWeight: 700,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            color: riley ? C.primarySoft : C.accent,
            marginBottom: 4,
          }}
        >
          {riley ? 'Riley · AI' : 'Caller'}
        </div>
        <div style={{ fontSize: size, lineHeight: 1.4, color: C.text }}>
          <Typed text={line.text} from={line.at} dur={line.dur} />
        </div>
      </div>
    </div>
  );
};

const TranscriptBody = ({ size, style }) => (
  <div
    style={{
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      padding: '0 22px 20px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'flex-end',
      overflow: 'hidden',
      maskImage: 'linear-gradient(180deg, transparent 0%, black 22%)',
      WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, black 22%)',
      ...style,
    }}
  >
    {LINES.map((l) => (
      <Bubble key={l.at} line={l} size={size} />
    ))}
  </div>
);

const Field = ({ f, compact }) => {
  const { sp, frame, s } = useTimeline();
  const c = f.tone === 'alert' ? C.alert : f.tone === 'success' ? C.success : C.primary;
  const p = sp(f.at, f.tone ? theme.spring.bouncy : theme.spring.snappy);
  const filled = frame >= s(f.at);
  const pulse = 0.6 + Math.sin(frame / 5) * 0.4;
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: compact ? 10 : 14,
        padding: compact ? '10px 12px' : '14px 16px',
        borderRadius: 16,
        background: alpha(C.white, filled ? 0.05 : 0.025),
        border: `1px solid ${filled ? alpha(c, 0.45 * clamp01(p)) : C.line}`,
        minWidth: 0,
      }}
    >
      <IconTile icon={f.icon} color={c} size={compact ? 34 : 44} active={f.tone && filled ? clamp01(p) : 0} />
      <div style={{ minWidth: 0, flex: 1 }}>
        <Label size={compact ? 11 : 13}>{f.label}</Label>
        <div style={{ marginTop: compact ? 3 : 6, height: compact ? 22 : 28, display: 'flex', alignItems: 'center' }}>
          {filled ? (
            f.tone === 'alert' ? (
              <Pill
                color={C.alert}
                solid
                size={compact ? 13 : 15}
                style={{ ...enter(p, { y: 8, scale: 0.5 }), boxShadow: glow(C.alert, 0.25 + pulse * 0.25) }}
              >
                EMERGENCY
              </Pill>
            ) : (
              <span
                style={{
                  fontSize: compact ? 17 : 21,
                  fontWeight: 600,
                  whiteSpace: 'nowrap',
                  ...enter(p, { y: 10, x: -8 }),
                }}
              >
                {compact && f.short ? f.short : f.value}
              </span>
            )
          ) : (
            <Skeleton width={compact ? 110 : 180} height={12} />
          )}
        </div>
      </div>
      {filled && f.tone !== 'alert' && (
        <Check at={f.at + 0.1} size={compact ? 20 : 26} color={f.tone === 'success' ? C.success : C.primary} />
      )}
    </div>
  );
};

const Wide = () => {
  const { status, level, who } = useCallStatus();
  const c = who === 'caller' ? C.accent : C.primary;
  return (
    <>
      <EnterPanel at={0.05} style={{ left: 48, top: 48, width: 400, height: 624 }}>
        <div style={{ position: 'absolute', inset: 0, padding: 28, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <CallHeader />
          <div style={{ marginTop: 56 }}>
            <CallOrb size={170} />
          </div>
          <div style={{ marginTop: 34, fontFamily: theme.fonts.display, fontSize: 36, fontWeight: 800, letterSpacing: '-0.02em' }}>Riley</div>
          <div style={{ fontSize: 18, color: C.textDim, marginTop: 4 }}>AI receptionist · Northside HVAC</div>
          <div style={{ marginTop: 26 }}>
            <Waveform width={300} height={58} level={Math.max(level, 0.08)} color={c} />
          </div>
          <Label style={{ marginTop: 14 }} color={level > 0.3 ? C.primarySoft : C.textFaint}>
            {status}
          </Label>
          <div
            style={{
              marginTop: 'auto',
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              padding: 14,
              borderRadius: 16,
              background: alpha(C.white, 0.04),
              border: `1px solid ${C.line}`,
            }}
          >
            <Avatar initials="MJ" color={C.accent} size={46} />
            <div>
              <div style={{ fontWeight: 600, fontSize: 19 }}>Maria Jensen</div>
              <div style={{ fontSize: 15, color: C.textDim, marginTop: 2 }}>(512) 555-0148 · New caller</div>
            </div>
          </div>
        </div>
      </EnterPanel>

      <EnterPanel at={0.15} style={{ left: 472, top: 48, width: 760, height: 330 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 24px 0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 700, fontSize: 19, fontFamily: theme.fonts.display }}>
            <MessageSquareText size={20} color={C.primarySoft} />
            Live transcript
          </div>
          <Label>Auto-captured</Label>
        </div>
        <TranscriptBody size={20} style={{ top: 60 }} />
      </EnterPanel>

      <EnterPanel at={0.25} style={{ left: 472, top: 394, width: 760, height: 278 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 24px 0' }}>
          <div style={{ fontWeight: 700, fontSize: 19, fontFamily: theme.fonts.display }}>Job ticket #4821</div>
          <Pill icon={Sparkles} color={C.accent} size={14}>
            Auto-filled by AI
          </Pill>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, padding: '18px 24px 0' }}>
          {FIELDS.map((f) => (
            <Field key={f.label} f={f} />
          ))}
        </div>
      </EnterPanel>

      <Toast
        at={TOAST}
        icon={MessageSquareText}
        title="Text sent to on-call tech"
        sub="Jake M. · arriving 2:30 PM"
        style={{ right: 72, top: 64 }}
      />
    </>
  );
};

const Narrow = () => {
  const { status, level, who } = useCallStatus();
  const c = who === 'caller' ? C.accent : C.primary;
  return (
    <>
      <EnterPanel at={0.05} style={{ left: 28, top: 28, width: 584, height: 190 }}>
        <div style={{ position: 'absolute', inset: 0, padding: 22, display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <CallOrb size={84} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <CallHeader size={14} />
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginTop: 10 }}>
                <span style={{ fontFamily: theme.fonts.display, fontSize: 28, fontWeight: 800 }}>Riley</span>
                <span style={{ fontSize: 15, color: C.textDim }}>AI receptionist</span>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 16 }}>
            <Waveform bars={30} width={380} height={40} level={Math.max(level, 0.08)} color={c} />
            <Label size={12} color={level > 0.3 ? C.primarySoft : C.textFaint} style={{ whiteSpace: 'nowrap' }}>
              {status.replace(' · job booked', '')}
            </Label>
          </div>
        </div>
      </EnterPanel>

      <EnterPanel at={0.15} style={{ left: 28, top: 232, width: 584, height: 286 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '18px 22px 0', fontWeight: 700, fontSize: 18, fontFamily: theme.fonts.display }}>
          <MessageSquareText size={19} color={C.primarySoft} />
          Live transcript
        </div>
        <TranscriptBody size={19} style={{ top: 52 }} />
      </EnterPanel>

      <EnterPanel at={0.25} style={{ left: 28, top: 532, width: 584, height: 160 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, padding: 12 }}>
          {FIELDS.map((f) => (
            <Field key={f.label} f={f} compact />
          ))}
        </div>
      </EnterPanel>

      <Toast
        at={TOAST}
        icon={MessageSquareText}
        title="Text sent to on-call tech"
        sub="Jake M. · arriving 2:30 PM"
        size={0.92}
        style={{ right: 44, top: 246 }}
      />
    </>
  );
};

export const VoiceAgent = () => {
  const { wide } = useTimeline();
  return <Stage tint="primary" tint2="indigo">{wide ? <Wide /> : <Narrow />}</Stage>;
};
