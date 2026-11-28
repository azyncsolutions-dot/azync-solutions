import { useState } from 'react';
import { motion } from 'framer-motion';
import { Bot, Send, CalendarCheck, RotateCcw } from 'lucide-react';
import { DemoRoot, Words, CheckBadge, TypingDots, LiveDot, AppIcon } from './kit';
import { useDemo } from './useDemo';
import { cn } from '../../utils/cn';

const SLOTS = { thu: 'Thu 10 AM', fri: 'Fri 2 PM' };

// 0 visitor asks · 1 typing · 2 answer + time chips · 3 visitor picks · 4 typing · 5 booked
const DURATIONS = [1100, 1000, 3000, 900, 900, 3400];

const Msg = ({ from, children }) => (
  <motion.div layout="position" transition={{ type: 'spring', stiffness: 320, damping: 32 }} className={cn('flex shrink-0', from === 'you' ? 'justify-end' : 'justify-start')}>
    {children}
  </motion.div>
);

const Bubble = ({ from, children }) => (
  <div
    className={cn(
      'demo-in max-w-[82%] rounded-2xl px-3.5 py-2.5 text-[13.5px] leading-snug',
      from === 'you' ? 'rounded-br-md bg-azync text-white shadow-[0_8px_20px_-10px_rgba(16,109,255,0.9)]' : 'rounded-bl-md bg-white text-az-ink ring-1 ring-az-line',
    )}
  >
    {children}
  </div>
);

const ChatDemo = ({ debugStep }) => {
  const [slot, setSlot] = useState(null);
  const [rootRef, demo] = useDemo({ length: DURATIONS.length, durations: DURATIONS, onCycle: () => setSlot(null), debugStep });
  const { step, run, setStep } = demo;
  const s = slot || 'fri';
  const key = `${run}`;

  const choose = (v) => {
    setSlot(v);
    setStep(3);
  };
  const restart = () => {
    setSlot(null);
    demo.restart();
  };

  return (
    <DemoRoot rootRef={rootRef} active={demo.active} label="Speed-to-lead chat agent demo">
      <div className="flex h-full flex-col p-4 sm:p-5">
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-3xl bg-white shadow-[0_24px_50px_-24px_rgba(16,64,180,0.4)] ring-1 ring-az-line">
          <div className="flex items-center gap-3 border-b border-az-line px-4 py-3">
            <AppIcon icon={Bot} size={36} className="rounded-full" />
            <span className="min-w-0 flex-1">
              <span className="block font-jakarta text-[14px] font-extrabold text-az-ink">AZync Assistant</span>
              <span className="flex items-center gap-1.5 text-[11px] text-slate-500">
                <LiveDot /> Replies instantly
              </span>
            </span>
            <button
              type="button"
              onClick={restart}
              aria-label="Restart chat"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-slate-400 ring-1 ring-az-line transition-colors hover:text-az-ink"
            >
              <RotateCcw size={13} />
            </button>
          </div>

          <div className="flex min-h-0 flex-1 flex-col justify-end gap-2.5 overflow-hidden bg-slate-50/70 px-3.5 py-3">
            <Msg from="you" key={`${key}-q`}>
              <Bubble from="you">Do you install heat pumps?</Bubble>
            </Msg>
            {step === 1 && (
              <Msg from="ai" key={`${key}-t1`}>
                <Bubble from="ai">
                  <TypingDots />
                </Bubble>
              </Msg>
            )}
            {step >= 2 && (
              <Msg from="ai" key={`${key}-a1`}>
                <div className="flex max-w-[88%] flex-col items-start gap-2">
                  <Bubble from="ai">
                    <Words text="Yes! Want a free estimate this week?" stagger={0.06} />
                  </Bubble>
                  <div className="flex gap-2">
                    {Object.entries(SLOTS).map(([id, label]) => {
                      const on = step >= 3 && s === id;
                      const off = step >= 3 && s !== id;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => choose(id)}
                          disabled={off}
                          className={cn(
                            'demo-pop cursor-pointer rounded-full px-3.5 py-1.5 text-[12px] font-semibold ring-1 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-az-blue',
                            on ? 'bg-azync text-white ring-transparent' : off ? 'cursor-default text-slate-300 ring-slate-200' : 'bg-white text-az-blue ring-blue-200 hover:-translate-y-0.5 hover:bg-blue-50',
                          )}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </Msg>
            )}
            {step >= 3 && (
              <Msg from="you" key={`${key}-r`}>
                <Bubble from="you">{SLOTS[s]} works</Bubble>
              </Msg>
            )}
            {step === 4 && (
              <Msg from="ai" key={`${key}-t2`}>
                <Bubble from="ai">
                  <TypingDots />
                </Bubble>
              </Msg>
            )}
            {step >= 5 && (
              <Msg from="ai" key={`${key}-card`}>
                <div className="demo-in flex w-[85%] items-center gap-3 rounded-2xl bg-white p-3 ring-1 ring-emerald-200 shadow-[0_10px_24px_-14px_rgba(16,185,129,0.6)]">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500 text-white">
                    <CalendarCheck size={18} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13.5px] font-bold text-az-ink">You&apos;re booked</span>
                    <span className="block text-[12px] text-slate-500">{SLOTS[s]} · free estimate</span>
                  </span>
                  <CheckBadge size={22} />
                </div>
              </Msg>
            )}
          </div>

          <div className="flex items-center gap-2 border-t border-az-line px-3 py-2.5">
            <span className={cn('flex h-9 flex-1 items-center rounded-full bg-slate-50 px-4 text-[12.5px] ring-1 ring-az-line', step === 2 ? 'text-az-blue' : 'text-slate-400')}>
              {step === 2 ? 'Tap a time above' : 'Message…'}
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-azync text-white">
              <Send size={14} />
            </span>
          </div>
        </div>
      </div>
    </DemoRoot>
  );
};

export default ChatDemo;
