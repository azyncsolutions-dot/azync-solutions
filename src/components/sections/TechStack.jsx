import { motion } from 'framer-motion';
import {
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiTypescript,
  SiPython,
  SiTailwindcss,
  SiFirebase,
  SiMongodb,
  SiFigma,
  SiVercel,
  SiMake,
  SiElevenlabs,
} from 'react-icons/si';
import { cn } from '../../utils/cn';

const ROW_1 = [
  { name: 'React', icon: SiReact, color: '#149ECA' },
  { name: 'Next.js', icon: SiNextdotjs, color: '#000000' },
  { name: 'Node.js', icon: SiNodedotjs, color: '#5FA04E' },
  { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
  { name: 'Python', icon: SiPython, color: '#3776AB' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
];
const ROW_2 = [
  { name: 'ElevenLabs', icon: SiElevenlabs, color: '#000000' },
  { name: 'Make', icon: SiMake, color: '#6D00CC' },
  { name: 'Firebase', icon: SiFirebase, color: '#DD2C00' },
  { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
  { name: 'Figma', icon: SiFigma, color: '#F24E1E' },
  { name: 'Vercel', icon: SiVercel, color: '#000000' },
];

/**
 * Pure-CSS marquee (compositor-only): the track holds two identical copies and
 * loops with translateX(-50%). Each copy repeats the logos 3× so it is always
 * wider than the screen — no gap on wide monitors.
 */
const Row = ({ items, reverse = false, duration = 40 }) => {
  const copy = [...items, ...items, ...items];
  return (
    <div className="group flex overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
      <ul
        className="flex w-max shrink-0 animate-marquee gap-4 pr-4 group-hover:[animation-play-state:paused]"
        style={{ animationDuration: `${duration}s`, animationDirection: reverse ? 'reverse' : 'normal' }}
      >
        {[...copy, ...copy].map((t, i) => (
          <li
            key={`${t.name}-${i}`}
            aria-hidden={i >= items.length ? 'true' : undefined}
            className="flex shrink-0 items-center gap-3.5 rounded-2xl border border-brand-border bg-white py-3.5 pl-4 pr-6 shadow-card transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-brand-lg"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-light">
              <t.icon size={26} style={{ color: t.color }} aria-hidden="true" />
            </span>
            <span className="font-jakarta text-base font-bold text-brand-dark">{t.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

const TechStack = () => {
  return (
    <section className="overflow-hidden border-t border-brand-border bg-white py-20 md:py-24" aria-labelledby="tech-title">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="container mx-auto mb-12 px-4 text-center"
      >
        <h2 id="tech-title" className={cn('font-jakarta text-3xl font-bold text-brand-dark md:text-4xl')}>
          Technologies We Master
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-brand-gray">The stack behind our voice agents, automations and web apps.</p>
      </motion.div>
      <div className="flex flex-col gap-3">
        <Row items={ROW_1} duration={60} />
        <Row items={ROW_2} duration={70} reverse />
      </div>
    </section>
  );
};

export default TechStack;
