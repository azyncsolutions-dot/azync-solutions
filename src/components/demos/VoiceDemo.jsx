import { useEffect, useState } from 'react';
import { PhoneCall, PhoneOff, Phone, Mic, ShieldCheck, CalendarCheck, Send } from 'lucide-react';
import { DemoRoot, Words, CheckBadge, Waveform, Segmented, Steps, AppIcon } from './kit';
import { useDemo } from './useDemo';
import { cn } from '../../utils/cn';

const SCENARIOS = [
  {
    id: 'emergency',
    label: 'AC emergency',
    short: 'Emergency',
    caller: { name: 'Maria J.', initials: 'MJ' },
    priority: { label: 'Urgent', tone: 'bg-red-50 text-red-600 ring-red-200' },
    slot: 'Today · 2:30 PM',
    lines: [
      ['riley', 'Northside Heating & Air, this is Riley. How can I help?'],
      ['caller', "Our AC stopped working and it's 94° inside."],
      ['riley', "I'll mark this urgent. A technician can be there at 2:30 today."],
      ['caller', 'Perfect, thank you!'],
    ],
  },
  {
    id: 'tuneup',
    label: 'Furnace tune-up',
    short: 'Tune-up',
    caller: { name: 'Dan B.', initials: 'DB' },
    priority: { label: 'Routine', tone: 'bg-blue-50 text-az-blue ring-blue-200' },
    slot: 'Thu · 10:00 AM',
    lines: [
      ['riley', 'Northside Heating & Air, this is Riley. How can I help?'],
      ['caller', "I'd like a furnace tune-up before winter."],
      ['riley', 'Happy to help. Thursday at 10 AM is open. Shall I book it?'],
      ['caller', 'Yes, Thursday works.'],
    ],
  },
  {
    id: 'afterhours',
    label: 'After-hours leak',
    short: 'After hours',
    caller: { name: 'Priya S.', initials: 'PS' },
    priority: { label: 'Urgent', tone: 'bg-red-50 text-red-600 ring-red-200' },
    slot: 'Tomorrow · 7:30 AM',
    lines: [
      ['riley', "Hi, this is Riley. We're closed, but I can help right now."],
      ['caller', 'Water is leaking from my AC unit.'],
      ['riley', "Switch it off at the thermostat. I'll book our first slot, 7:30 AM."],
      ['caller', 'Great, thanks!'],
    ],
  },
];

// 0 ringing · 1-4 one line each · 5 booked
const DURATIONS = [1500, 2300, 2100, 2700, 1500, 3200];
const TRACK = [
  { label: 'Answered', icon: PhoneCall },
  { label: 'Triaged', icon: ShieldCheck },
  { label: 'Booked', icon: CalendarCheck },
];

// Remounted (via key) for each new call so it always starts at 00:00.
const CallClock = ({ running }) => {
  const [sec, setSec] = useState(0);
  useEffect(() => {
    if (!running) return undefined;
    const id = setInterval(() => setSec((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [running]);
  return <span className="font-mono tabular-nums">00:{String(sec).padStart(2, '0')}</span>;
};

const Orb = ({ ringing, size = 76 }) => (
  <span className="relative flex shrink-0 items-center justify-center" style={{ width: size, height: size }}>
    {ringing && (
      <>
        <span className="demo-ring absolute inset-0 rounded-full bg-az-blue/25" />
        <span className="demo-ring absolute inset-0 rounded-full bg-az-blue/25" style={{ animationDelay: '0.6s' }} />
      </>
    )}
    <span className="relative flex h-full w-full items-center justify-center rounded-full bg-azync text-white shadow-[0_12px_30px_-8px_rgba(16,109,255,0.7)]">
      {ringing ? <PhoneCall size={size * 0.36} /> : <Mic size={size * 0.34} />}
    </span>
  </span>
);

const VoiceDemo = ({ wide = false, debugStep }) => {
  const [idx, setIdx] = useState(0);
  const sc = SCENARIOS[idx];
  const [rootRef, demo] = useDemo({
    length: DURATIONS.length,
    durations: DURATIONS,
    hold: 2400,
    onCycle: () => setIdx((i) => (i + 1) % SCENARIOS.length),
    debugStep,
  });
  const { step, run } = demo;
  const key = `${run}-${idx}`;
  const ringing = step === 0;
  const booked = step >= 5;
  const lineIdx = Math.min(step, 4) - 1;
  const line = lineIdx >= 0 ? sc.lines[lineIdx] : null;
  const speaking = step >= 1 && step <= 4;
  const tracked = booked ? 3 : step >= 3 ? 2 : step >= 1 ? 1 : 0;

  const pick = (id) => {
    setIdx(SCENARIOS.findIndex((s) => s.id === id));
    demo.restart();
  };

  const status = ringing ? (
    <span className="font-semibold text-az-blue">Incoming call…</span>
  ) : booked ? (
    <span className="font-semibold text-emerald-600">Call complete</span>
  ) : (
    <span className="inline-flex items-center gap-1.5 font-semibold text-slate-500">
      <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
      <CallClock key={key} running={demo.active && !booked} />
    </span>
  );

  const caption = (
    <div className="demo-panel flex min-h-0 flex-1 flex-col p-4">
      {!wide && (
        <div className="mb-2 flex items-center gap-2.5 border-b border-az-line pb-2.5">
          <Orb ringing={ringing} size={34} />
          <span className="font-jakarta text-[14px] font-extrabold text-az-ink">Riley</span>
          <Waveform className="h-4 flex-1" bars={14} active={speaking} />
          <span className="text-[11px]">{status}</span>
        </div>
      )}
      <div className="flex items-center justify-between">
        {line ? (
          <span className="flex items-center gap-2 text-[12px] font-semibold text-slate-500">
            {line[0] === 'riley' ? (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-azync text-white">
                <Mic size={11} />
              </span>
            ) : (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-200 text-[9px] font-bold text-slate-600">{sc.caller.initials}</span>
            )}
            {line[0] === 'riley' ? 'Riley' : sc.caller.name}
          </span>
        ) : (
          <span className="text-[12px] font-semibold text-slate-400">Live caption</span>
        )}
        {step >= 3 && <span className={cn('demo-pop rounded-full px-2.5 py-0.5 text-[11px] font-bold ring-1', sc.priority.tone)}>{sc.priority.label}</span>}
      </div>
      <div className="flex flex-1 items-center">
        {line ? (
          <p key={`${key}-${lineIdx}`} className={cn('font-jakarta font-semibold leading-snug text-az-ink', wide ? 'text-[19px]' : 'text-[15px]')}>
            <Words text={line[1]} stagger={0.05} />
          </p>
        ) : (
          <p className="text-[15px] text-slate-400">Waiting for Riley to answer…</p>
        )}
      </div>
    </div>
  );

  const outcome = (
    <div className={cn('demo-panel flex items-center gap-3 p-3 transition-opacity duration-500', booked ? 'opacity-100' : 'opacity-60')}>
      {booked ? (
        <>
          <AppIcon icon={CalendarCheck} size={40} />
          <div key={key} className="demo-in min-w-0 flex-1">
            <div className="text-[13.5px] font-bold text-az-ink">Appointment booked</div>
            <div className="text-[12px] text-slate-500">{sc.slot}</div>
          </div>
          {wide && (
            <span className="demo-pop inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200" style={{ animationDelay: '0.35s' }}>
              <Send size={11} /> Tech notified
            </span>
          )}
          <CheckBadge size={22} />
        </>
      ) : (
        <>
          <AppIcon icon={CalendarCheck} size={40} muted />
          <div className="flex-1 space-y-1.5">
            <span className="relative block h-2.5 w-32 overflow-hidden rounded bg-slate-100">
              <span className="demo-sweep absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white to-transparent" />
            </span>
            <span className="block h-2 w-20 rounded bg-slate-100" />
          </div>
        </>
      )}
    </div>
  );

  return (
    <DemoRoot rootRef={rootRef} active={demo.active} label="Riley AI voice receptionist demo">
      <div className="flex h-full flex-col gap-3 p-4 sm:p-5">
        <div className={cn('flex items-center gap-3', wide ? 'justify-between' : 'justify-center')}>
          {wide && (
            <span className="flex items-center gap-2 text-[12px] font-semibold text-slate-500">
              <Phone size={14} className="text-az-blue" /> Try a call:
            </span>
          )}
          <Segmented options={SCENARIOS.map((s) => ({ id: s.id, label: wide ? s.label : s.short }))} value={sc.id} onChange={pick} />
        </div>

        {wide ? (
          <div className="grid min-h-0 flex-1 grid-cols-[200px_1fr] gap-4">
            {/* Phone */}
            <div className="flex flex-col items-center rounded-[34px] bg-white px-4 pb-4 pt-3 shadow-[0_24px_50px_-24px_rgba(16,64,180,0.45)] ring-1 ring-az-line">
              <span className="h-1.5 w-14 rounded-full bg-slate-200" />
              <div className="mt-3 text-[11px]">{status}</div>
              <div className="mt-5">
                <Orb ringing={ringing} />
              </div>
              <div className="mt-3 font-jakarta text-lg font-extrabold text-az-ink">Riley</div>
              <div className="text-[11px] text-slate-500">AI receptionist</div>
              <Waveform className="mt-4 w-full px-2" bars={16} active={speaking} />
              <div className="mt-auto flex items-center gap-5">
                {ringing ? (
                  <>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-red-500 text-white">
                      <PhoneOff size={16} />
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500 text-white">
                      <Phone size={16} />
                    </span>
                  </>
                ) : (
                  <span className={cn('flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors duration-500', booked ? 'bg-slate-300' : 'bg-red-500')}>
                    <PhoneOff size={16} />
                  </span>
                )}
              </div>
            </div>

            <div className="flex min-h-0 flex-col gap-3">
              {caption}
              <div className="demo-panel px-6 py-3">
                <Steps steps={TRACK} done={tracked} />
              </div>
              {outcome}
            </div>
          </div>
        ) : (
          <div className="flex min-h-0 flex-1 flex-col gap-2.5">
            {caption}
            <div className="demo-panel px-4 py-2.5">
              <Steps steps={TRACK} done={tracked} />
            </div>
            {outcome}
          </div>
        )}
      </div>
    </DemoRoot>
  );
};

export default VoiceDemo;
