import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowDown, MousePointerClick } from 'lucide-react';
import { products } from '../../data/products';
import { DEMOS } from '../demos';
import RevealText from '../ui/RevealText';
import TalkToRiley from '../ui/TalkToRiley';
import ChatWithSofia from '../ui/ChatWithSofia';
import { bookingIntent } from '../../utils/calendly';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { cn } from '../../utils/cn';

const ProductCard = ({ product, index, isXL, isMd }) => {
  const glowRef = useRef(null);
  const Icon = product.icon;
  const Demo = DEMOS[product.id];
  const wide = product.variant === 'wide' && (product.wideFrom === 'md' ? isMd : isXL);

  // Border spotlight: a pre-rendered glow that follows the cursor with transform only
  // (compositor-only, never repaints the card).
  const onMove = (e) => {
    const g = glowRef.current;
    if (!g) return;
    const r = e.currentTarget.getBoundingClientRect();
    g.style.transform = `translate3d(${e.clientX - r.left - 260}px, ${e.clientY - r.top - 260}px, 0)`;
  };

  return (
    <motion.article
      id={`demo-${product.id}`}
      onPointerMove={onMove}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ type: 'spring', stiffness: 90, damping: 20, delay: (index % 2) * 0.08 }}
      className={cn(
        'group relative scroll-mt-28 overflow-hidden rounded-[28px] bg-az-edge p-px shadow-[0_24px_60px_-28px_rgba(16,64,180,0.4)] transition-shadow duration-500 hover:shadow-[0_34px_80px_-28px_rgba(16,64,180,0.5)]',
        product.span,
      )}
    >
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-[520px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(16,109,255,0.55),rgba(69,23,234,0.25)_45%,transparent)] opacity-0 transition-opacity duration-500 will-change-transform group-hover:opacity-100"
      />
      <div className="relative flex h-full flex-col overflow-hidden rounded-[27px] bg-white">
        <div className="h-[420px] border-b border-az-line xl:h-[440px]">
          <Demo wide={wide} />
        </div>

        <div className="relative flex flex-1 flex-col gap-4 px-6 pb-7 pt-6 md:px-7">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-azync text-white shadow-[0_8px_20px_-8px_rgba(16,109,255,0.7)]">
              <Icon size={19} aria-hidden="true" />
            </span>
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-az-blue">{product.eyebrow}</span>
            <span className="ml-auto hidden items-center gap-1.5 rounded-full bg-az-mist px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500 ring-1 ring-az-line sm:inline-flex">
              <MousePointerClick size={12} aria-hidden="true" /> Interactive
            </span>
          </div>
          <h3 className="font-jakarta text-2xl font-bold leading-tight text-az-ink md:text-[1.65rem]">{product.title}</h3>
          <p className="max-w-xl text-[15px] leading-relaxed text-slate-600">{product.description}</p>
          <ul className="flex flex-wrap gap-2" aria-label="Capabilities">
            {product.tags.map((tag) => (
              <li key={tag} className="rounded-full bg-az-mist px-3 py-1 text-xs font-medium text-slate-600 ring-1 ring-az-line">
                {tag}
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
            {product.live === 'riley' && <TalkToRiley tone="link" />}
            {product.live === 'sofia' && <ChatWithSofia tone="link" />}
            <Link
              to={product.cta.to}
              className="group/link inline-flex w-fit items-center gap-2 rounded-lg text-sm font-semibold text-az-ink transition-colors hover:text-az-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-az-blue focus-visible:ring-offset-4"
            >
              {product.cta.label}
              <ArrowUpRight size={16} className="transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

const Backdrop = () => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
    <div className="absolute -top-56 left-1/2 h-[640px] w-[1000px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(16,109,255,0.12),transparent)] animate-aurora" />
    <div className="absolute -left-48 top-1/3 h-[560px] w-[560px] rounded-full bg-[radial-gradient(closest-side,rgba(69,23,234,0.08),transparent)] animate-aurora-slow" />
    <div className="bg-grid-light absolute inset-0 [mask-image:radial-gradient(ellipse_80%_45%_at_50%_0%,black,transparent)]" />
  </div>
);

const ProductShowcase = ({ id = 'products', showFilmsLink = true }) => {
  const isXL = useMediaQuery('(min-width: 1280px)');
  const isMd = useMediaQuery('(min-width: 768px)');
  return (
    <div className="bg-white px-2 py-4 sm:px-3 md:px-4 md:py-6">
      <section
        id={id}
        aria-labelledby={`${id}-title`}
        className="relative isolate overflow-hidden rounded-[32px] bg-az-tint py-24 ring-1 ring-az-edge md:rounded-[48px] md:py-32"
      >
        <Backdrop />
        <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <div className="mb-14 grid gap-10 md:mb-20 lg:grid-cols-[1.35fr_1fr] lg:items-end">
            <div>
              <motion.span
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-az-blue ring-1 ring-az-line"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                Live product demos
              </motion.span>
              <RevealText
                id={`${id}-title`}
                text="AI systems that run your business"
                highlight="while you sleep."
                highlightClassName="text-azync"
                className="mt-6 font-jakarta text-4xl font-extrabold leading-[1.05] tracking-tight text-az-ink md:text-5xl lg:text-6xl"
              />
            </div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25, type: 'spring', stiffness: 80, damping: 18 }}
            >
              <p className="text-lg leading-relaxed text-slate-600">
                Try them. Pick a call for Riley, browse homes with Sofía, give the agent a task or send a lead through a workflow.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/contact#book"
                  {...bookingIntent}
                  className="inline-flex items-center gap-2 rounded-xl bg-azync px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_-12px_rgba(16,109,255,0.8)] transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-az-blue focus-visible:ring-offset-2"
                >
                  Book a live demo <ArrowUpRight size={16} />
                </Link>
                {showFilmsLink && (
                  <a
                    href="#films"
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-az-ink ring-1 ring-az-line transition-colors hover:ring-az-blue/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-az-blue"
                  >
                    Watch the films <ArrowDown size={16} />
                  </a>
                )}
              </div>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-6">
            {products.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} isXL={isXL} isMd={isMd} />
            ))}
          </div>

          <p className="mt-12 text-center text-sm text-slate-500">
            Demos run in your browser with sample data.{' '}
            <Link to="/contact" className="font-semibold text-az-blue underline-offset-4 hover:underline">
              See one running on your numbers →
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
};

export default ProductShowcase;
