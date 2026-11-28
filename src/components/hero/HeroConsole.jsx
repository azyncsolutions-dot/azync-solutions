import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { PhoneCall, Bot, Workflow, SquareKanban, Hand } from 'lucide-react';
import HeroGlobe from './HeroGlobe';
import { cn } from '../../utils/cn';

const CHIPS = [
  { id: 'voice', label: 'Voice agent', icon: PhoneCall, pos: 'left-[5%] top-[17%]' },
  { id: 'agent', label: 'AI agents', icon: Bot, pos: 'right-[5%] top-[23%]' },
  { id: 'workflow', label: 'Automations', icon: Workflow, pos: 'left-[4%] top-[62%]' },
  { id: 'crm', label: 'CRM pipelines', icon: SquareKanban, pos: 'right-[4%] top-[57%]' },
];
const EVENTS = [
  { chip: 0, title: 'Emergency call answered', sub: 'Riley · after hours, first ring' },
  { chip: 1, title: '14 follow-ups drafted', sub: 'AI agent · finished in 6.4s' },
  { chip: 2, title: 'Hot lead routed', sub: 'Score 92 → appointment booked' },
  { chip: 3, title: 'Deal moved to Booked', sub: 'Heat pump install · $7,400' },
];

/** Hero "live operations" console: interactive globe + clickable product chips + live event feed. */
const HeroConsole = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.3 });
  const [ev, setEv] = useState(0);
  const [hinted, setHinted] = useState(false);

  useEffect(() => {
    if (!inView) return undefined;
    const id = setInterval(() => setEv((e) => (e + 1) % EVENTS.length), 3800);
    return () => clearInterval(id);
  }, [inView]);

  const event = EVENTS[ev];
  const goTo = (id) => document.getElementById(`demo-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });

  return (
    <div ref={ref} className="relative aspect-square w-full overflow-hidden rounded-[22px] bg-gradient-to-b from-white to-az-mist" onPointerDown={() => setHinted(true)}>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(rgba(11,21,51,0.07)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_45%,black,transparent)]"
      />
      <HeroGlobe pulse={ev + 1} className="absolute inset-0" />

      <div className="pointer-events-none absolute inset-x-5 top-4 flex items-center justify-between">
        <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-slate-500">Live operations</span>
        <span className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-600">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />
            <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
          4 / 4 systems online
        </span>
      </div>

      {CHIPS.map((c, i) => {
        const on = EVENTS[ev].chip === i;
        return (
          <button
            key={c.id}
            type="button"
            onClick={() => goTo(c.id)}
            className={cn(
              'group absolute flex cursor-pointer items-center gap-2 rounded-2xl bg-white py-1.5 pl-1.5 pr-3 text-[12px] font-bold text-az-ink ring-1 transition-all duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-az-blue sm:text-[13px]',
              c.pos,
              i % 2 ? 'animate-float-slow' : 'animate-float',
              on
                ? 'ring-az-blue/60 shadow-[0_14px_30px_-12px_rgba(16,109,255,0.6)]'
                : 'ring-az-line shadow-[0_8px_22px_-14px_rgba(16,64,180,0.4)] hover:ring-az-blue/40',
            )}
            style={{ animationDelay: `${i * -1.3}s` }}
            aria-label={`See the ${c.label} demo`}
          >
            <span
              className={cn(
                'flex h-7 w-7 items-center justify-center rounded-xl text-white transition-colors duration-500 sm:h-8 sm:w-8',
                on ? 'bg-azync' : 'bg-az-mist text-az-blue',
              )}
            >
              <c.icon size={15} />
            </span>
            {c.label}
          </button>
        );
      })}

      <div className="pointer-events-none absolute inset-x-0 bottom-5 flex justify-center px-4">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={ev}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 260, damping: 26 }}
            className="flex items-center gap-3 rounded-2xl bg-white py-2.5 pl-2.5 pr-4 ring-1 ring-az-line shadow-[0_20px_44px_-18px_rgba(16,64,180,0.45)]"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-azync text-white">
              {(() => {
                const Icon = CHIPS[event.chip].icon;
                return <Icon size={17} />;
              })()}
            </span>
            <span>
              <span className="block font-jakarta text-[14px] font-bold text-az-ink">{event.title}</span>
              <span className="block text-[11.5px] text-slate-500">{event.sub}</span>
            </span>
          </motion.div>
        </AnimatePresence>
      </div>

      <span
        className={cn(
          'pointer-events-none absolute bottom-[92px] left-1/2 hidden -translate-x-1/2 items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[10px] font-semibold text-slate-500 ring-1 ring-az-line transition-opacity duration-500 md:flex',
          hinted ? 'opacity-0' : 'opacity-100',
        )}
      >
        <Hand size={11} /> Drag to spin
      </span>
    </div>
  );
};

export default HeroConsole;
