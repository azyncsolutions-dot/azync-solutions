import { useState } from 'react';
import { Bot, Database, Mail, FileText, Calendar, MessageSquare, Table2, Users } from 'lucide-react';
import { DemoRoot, Words, CheckBadge, Spinner, Segmented, AppIcon, CountUp } from './kit';
import { useDemo } from './useDemo';
import { cn } from '../../utils/cn';

const TASKS = [
  {
    id: 'followups',
    label: 'Follow-ups',
    goal: 'Follow up with quiet leads',
    tools: [
      { icon: Database, name: 'CRM', value: 14, unit: 'quiet leads' },
      { icon: Mail, name: 'Inbox', value: 14, unit: 'threads read' },
      { icon: FileText, name: 'Drafts', value: 14, unit: 'emails written' },
      { icon: Calendar, name: 'Schedule', text: '9 AM', unit: 'send time' },
    ],
  },
  {
    id: 'confirm',
    label: 'Confirm jobs',
    goal: "Confirm tomorrow's jobs",
    tools: [
      { icon: Calendar, name: 'Calendar', value: 9, unit: 'jobs found' },
      { icon: MessageSquare, name: 'SMS', value: 9, unit: 'texts sent' },
      { icon: Database, name: 'CRM', value: 7, unit: 'confirmed' },
      { icon: Users, name: 'Team', text: 'Sent', unit: 'route plan' },
    ],
  },
  {
    id: 'report',
    label: 'Revenue report',
    goal: 'Weekly revenue report',
    tools: [
      { icon: Table2, name: 'Invoices', value: 126, unit: 'pulled' },
      { icon: Database, name: 'CRM', value: 41, unit: 'jobs matched' },
      { icon: FileText, name: 'Report', text: 'Ready', unit: 'with charts' },
      { icon: Users, name: 'Owners', value: 3, unit: 'notified' },
    ],
  },
];

// 0 read goal · 1-4 use each tool · 5 done
const DURATIONS = [1300, 1350, 1350, 1350, 1350, 3000];

const AgentDemo = ({ debugStep }) => {
  const [idx, setIdx] = useState(0);
  const task = TASKS[idx];
  const [rootRef, demo] = useDemo({
    length: DURATIONS.length,
    durations: DURATIONS,
    hold: 2200,
    onCycle: () => setIdx((i) => (i + 1) % TASKS.length),
    debugStep,
  });
  const { step, run } = demo;
  const key = `${run}-${idx}`;
  const done = step >= 1 ? Math.min(step - 1, 4) : 0;
  const active = step >= 1 && step <= 4 ? step - 1 : -1;
  const finished = step >= 5;
  const progress = finished ? 1 : done / 4 + (active >= 0 ? 0.12 : 0);

  const pick = (id) => {
    setIdx(TASKS.findIndex((t) => t.id === id));
    demo.restart();
  };

  return (
    <DemoRoot rootRef={rootRef} active={demo.active} label="Autonomous AI agent demo">
      <div className="flex h-full flex-col gap-3 p-4 sm:p-5">
        <Segmented className="self-center" options={TASKS.map((t) => ({ id: t.id, label: t.label }))} value={task.id} onChange={pick} />

        {/* Goal */}
        <div className="demo-panel flex items-center gap-3 p-3.5">
          <span className="relative">
            {!finished && step >= 1 && <span className="demo-ring absolute inset-0 rounded-[28%] bg-az-blue/30" />}
            <AppIcon icon={Bot} size={42} className="relative" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="demo-label">Goal</div>
            <div key={key} className="mt-0.5 line-clamp-2 font-jakarta text-[15px] font-bold leading-snug text-az-ink">
              <Words text={task.goal} stagger={0.06} />
            </div>
          </div>
          <span className={cn('flex shrink-0 items-center gap-1.5 text-[12px] font-semibold', finished ? 'text-emerald-600' : 'text-slate-500')}>
            {finished ? <CheckBadge size={18} /> : step >= 1 ? <Spinner /> : null}
            {finished ? 'Done' : step >= 1 ? 'Working' : 'Planning'}
          </span>
        </div>

        {/* Tool lane */}
        <div className="demo-panel relative flex min-h-0 flex-1 items-center px-3 py-4">
          <span className="absolute inset-x-[12%] top-[calc(50%-34px)] h-[2px] rounded-full bg-az-line">
            <span
              className="block h-full origin-left rounded-full bg-azync transition-transform duration-700 ease-out"
              style={{ transform: `scaleX(${Math.min(done / 3, 1)})` }}
            />
          </span>
          {task.tools.map((t, i) => {
            const isDone = i < done;
            const isNow = i === active;
            return (
              <div key={`${key}-${i}`} className="relative flex flex-1 flex-col items-center text-center">
                <span className="relative">
                  {isNow && <span className="demo-ring absolute inset-0 rounded-[28%] bg-az-blue/30" />}
                  <AppIcon icon={t.icon} size={44} muted={!isDone && !isNow} className={cn('relative', isNow && 'scale-110')} />
                  {isDone && <CheckBadge size={16} className="absolute -right-1.5 -top-1.5 ring-2 ring-white" />}
                </span>
                <span className={cn('mt-2 text-[11.5px] font-semibold transition-colors duration-300', isDone || isNow ? 'text-az-ink' : 'text-slate-400')}>{t.name}</span>
                <span className="mt-1.5 flex h-[38px] flex-col items-center justify-start">
                  {isDone ? (
                    <span className="demo-in flex flex-col items-center">
                      <span className="font-jakarta text-[19px] font-extrabold leading-none text-az-ink">
                        {t.text ? t.text : <CountUp value={t.value} />}
                      </span>
                      <span className="mt-1 text-[10.5px] text-slate-500">{t.unit}</span>
                    </span>
                  ) : isNow ? (
                    <Spinner className="mt-1" />
                  ) : (
                    <span className="mt-2 block h-1.5 w-8 rounded-full bg-slate-100" />
                  )}
                </span>
              </div>
            );
          })}
        </div>

        {/* Progress */}
        <div className="flex items-center gap-3 px-1">
          <span className="h-2 flex-1 overflow-hidden rounded-full bg-white ring-1 ring-az-line">
            <span className="block h-full origin-left rounded-full bg-azync transition-transform duration-700 ease-out" style={{ transform: `scaleX(${progress})` }} />
          </span>
          <span className="w-10 text-right text-[12px] font-bold tabular-nums text-az-ink">{Math.round(progress * 100)}%</span>
        </div>
      </div>
    </DemoRoot>
  );
};

export default AgentDemo;
