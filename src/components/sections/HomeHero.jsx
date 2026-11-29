import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowDown, ArrowRight, CalendarCheck, CheckCircle2 } from 'lucide-react';
import RevealText from '../ui/RevealText';
import HeroConsole from '../hero/HeroConsole';
import TalkToRiley from '../ui/TalkToRiley';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';
import { bookingIntent } from '../../utils/calendly';

const capabilities = ['24/7 AI call answering', 'Custom AI agents', 'Workflow & CRM automation'];

const HeroBackdrop = () => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
    <div className="bg-grid-light absolute inset-0 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_30%,black,transparent)]" />
    <div className="absolute -top-40 left-[5%] h-[560px] w-[560px] rounded-full bg-[radial-gradient(closest-side,rgba(33,150,243,0.20),transparent)] animate-aurora" />
    <div className="absolute -bottom-40 right-[0%] h-[640px] w-[640px] rounded-full bg-[radial-gradient(closest-side,rgba(63,81,181,0.16),transparent)] animate-aurora-slow" />
    <div className="absolute right-[30%] top-[20%] h-[300px] w-[300px] rounded-full bg-[radial-gradient(closest-side,rgba(34,211,238,0.14),transparent)] animate-aurora" />
  </div>
);

const HomeHero = () => {
  const reduced = usePrefersReducedMotion();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(rx, { stiffness: 120, damping: 20 });
  const rotateY = useSpring(ry, { stiffness: 120, damping: 20 });

  const onMove = (e) => {
    if (reduced) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ry.set(x * 5);
    rx.set(-y * 5);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  const scrollToNext = () => {
    window.scrollTo({ top: window.innerHeight, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <section
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="relative isolate flex min-h-[90vh] items-center overflow-hidden bg-brand-light pb-24 pt-10 lg:pb-28"
    >
      <HeroBackdrop />

      <div className="container relative z-10 mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
          {/* Copy */}
          <div className="flex flex-col items-start gap-6">
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 100, damping: 18 }}
              className="inline-flex items-center gap-2 rounded-full border border-[rgba(33,150,243,0.20)] bg-white/90 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-deep shadow-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              AI Voice Agents &amp; Software Studio
            </motion.span>

            <RevealText
              as="h1"
              text="We Build AI Voice Agents &"
              highlight="Custom Software."
              highlightClassName="text-gradient-animated"
              delay={0.1}
              className="font-jakarta text-5xl font-bold leading-[1.08] tracking-tight text-brand-dark md:text-6xl lg:text-7xl"
            />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, type: 'spring', stiffness: 90, damping: 18 }}
              className="max-w-xl text-lg leading-relaxed text-brand-gray md:text-xl"
            >
              We build intelligent 24/7 AI voice receptionists (like Riley for HVAC businesses), custom workflow automation, and high-performance web
              applications.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, type: 'spring', stiffness: 90, damping: 18 }}
              className="mt-2 flex flex-wrap items-center gap-3"
            >
              <TalkToRiley />
              <Link
                to="/contact#book"
                {...bookingIntent}
                className="group/book inline-flex items-center gap-3 rounded-[12px] bg-white py-2.5 pl-2.5 pr-5 font-inter text-[15px] font-semibold text-az-ink shadow-[0_10px_28px_-14px_rgba(16,64,180,0.35)] ring-1 ring-az-line transition-all duration-300 hover:-translate-y-0.5 hover:text-az-blue hover:ring-az-blue/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-az-blue focus-visible:ring-offset-2"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-az-tint text-az-blue ring-1 ring-az-edge">
                  <CalendarCheck size={15} aria-hidden="true" />
                </span>
                Book a Meeting
                <ArrowRight size={16} aria-hidden="true" className="opacity-70 transition-transform duration-300 group-hover/book:translate-x-0.5" />
              </Link>
            </motion.div>

            <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-2" aria-label="What we build">
              {capabilities.map((c, i) => (
                <motion.li
                  key={c}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.85 + i * 0.08, type: 'spring', stiffness: 110, damping: 18 }}
                  className="flex items-center gap-2 text-sm font-medium text-brand-dark/80"
                >
                  <CheckCircle2 size={16} className="text-brand-blue" aria-hidden="true" />
                  {c}
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Live operations console */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.3, type: 'spring', stiffness: 60, damping: 16 }}
            style={{ rotateX, rotateY, transformPerspective: 1400 }}
            className="relative mx-auto w-full max-w-[560px]"
          >
            <div aria-hidden="true" className="absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(closest-side,rgba(16,109,255,0.22),transparent)]" />

            <div className="relative rounded-[28px] bg-white p-1.5 shadow-[0_50px_120px_-36px_rgba(16,64,180,0.45)] ring-1 ring-az-line">
              <div className="flex items-center gap-3 px-4 py-3">
                <span className="flex gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FF5C7A]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FBBF24]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#34D399]/80" />
                </span>
                <span className="flex-1 truncate text-center text-xs font-medium text-slate-500">azync · live operations</span>
                <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-emerald-600 ring-1 ring-emerald-200">Live</span>
              </div>
              <HeroConsole />
            </div>

          </motion.div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-6 hidden justify-center md:flex">
        <button
          type="button"
          onClick={scrollToNext}
          className="pointer-events-auto flex animate-float cursor-pointer flex-col items-center gap-2 text-brand-blue transition-colors hover:text-brand-deep"
          aria-label="Scroll down"
        >
          <span className="text-xs font-semibold uppercase tracking-widest">Scroll</span>
          <ArrowDown size={20} />
        </button>
      </div>
    </section>
  );
};

export default HomeHero;
