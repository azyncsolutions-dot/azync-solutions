import React, { useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import worldDotsMap from '../assets/map/world-dots.svg';
import { Star, BadgeCheck, Quote, Globe2, Users, Award, ArrowRight } from 'lucide-react';
import Badge from '../components/ui/Badge';
import { isPageHidden } from '../data/site';

// ─── Review Data ──────────────────────────────────────────────────────────────
const allReviews = [
  {
    id: 1,
    quote: "Excellent Work! Outstanding AI voice agent solution delivered for our food business. They successfully set up the voice agent and the results were beyond expectations.",
    name: "Verified Client",
    role: "AI Voice Agent Project",
    flag: "🌍",
    isGreen: true,
    tags: ["AI Development", "Voice Agent", "Automation"],
  },
  {
    id: 2,
    quote: "I had the pleasure of working with Ali on building an AI automation system for our business, and I can wholeheartedly recommend him. The collaboration felt smooth and reliable from start to finish. Ali is your guy.",
    name: "Verified Client",
    role: "AI Automation System",
    flag: "🌍",
    isGreen: true,
    tags: ["AI Automation", "Make", "Zapier"],
  },
  {
    id: 3,
    quote: "One of my fav person to work with. Attention to detail goes above and beyond. He always wants to make sure the client is being taken care of the right way. Really appreciate that, thank you for all that you do.",
    name: "mandywilliams",
    role: "Repeat Client · United States",
    flag: "🇺🇸",
    isGreen: false,
    tags: ["Repeat Client", "Reliable"],
  },
  {
    id: 4,
    quote: "Wow is all I can say. Great at what he does. Go above and beyond. Do whatever it takes to get the job completed correctly. I will make sure to use him for most of my projects. Attention to detail is top-notch.",
    name: "mandywilliams",
    role: "Repeat Client · United States",
    flag: "🇺🇸",
    isGreen: false,
    tags: ["Top Notch", "Detail-oriented"],
  },
  {
    id: 5,
    quote: "Absolutely phenomenal experience! The work exceeded my expectations in every way. Communication was seamless, every question I had was answered promptly. I highly recommend Zain for anyone looking for exceptional work.",
    name: "lucialucci",
    role: "Client · Canada",
    flag: "🇨🇦",
    isGreen: false,
    tags: ["Phenomenal", "Communication"],
  },
  {
    id: 6,
    quote: "Seller was amazing! This was exactly what I was looking for. He was very responsive and understanding to my needs.",
    name: "solo24",
    role: "Client · United States",
    flag: "🇺🇸",
    isGreen: false,
    tags: ["Responsive", "Understanding"],
  },
  {
    id: 7,
    quote: "This man is awesome! He helped me with my complicated project and solved the issue! He was truly into the project and basically saved the whole startup!",
    name: "keewlnek",
    role: "Client · Poland",
    flag: "🇵🇱",
    isGreen: false,
    tags: ["Problem Solver", "Startup"],
  },
  {
    id: 8,
    quote: "I am very happy with this Seller's work! Highly recommend him! He does very good work at a reasonable price and delivery is fast. Thanks a lot!",
    name: "desperado23",
    role: "Repeat Client · Trinidad & Tobago",
    flag: "🇹🇹",
    isGreen: false,
    tags: ["Fast Delivery", "Value"],
  },
  {
    id: 9,
    quote: "Great work, professionally done on time! Plan to engage him more for future projects.",
    name: "Verified Client",
    role: "Custom AI & Workflow Automation",
    flag: "🌍",
    isGreen: false,
    tags: ["On Time", "Professional"],
  },
  {
    id: 10,
    quote: "Throughout the entire project, he communicated clearly and proactively, kept us updated every step of the way, and acted quickly whenever action was needed.",
    name: "Verified Client",
    role: "CRM & Automation Project",
    flag: "🌍",
    isGreen: false,
    tags: ["CRM", "Communication"],
  },
];

// ─── World map ────────────────────────────────────────────────────────────────
// Dot-matrix world generated offline from real country shapes (dotted-map), so the
// geography is accurate and the asset is a single static SVG (~8 KB gzipped).
// Pin x/y are percentages of the map, projected from real city coordinates.
const MAP_HQ = { name: 'Islamabad', x: 69.55, y: 47.49 };
const MAP_CLIENTS = [
  // North America & Caribbean
  { x: 27.27, y: 43.3, arc: true }, // New York
  { x: 14.09, y: 47.49, arc: true }, // Los Angeles
  { x: 23.18, y: 41.9 }, // Chicago
  { x: 21.36, y: 50.29 }, // Houston
  { x: 25.45, y: 51.68 }, // Miami
  { x: 25.45, y: 40.51, arc: true }, // Toronto
  { x: 13.18, y: 36.32 }, // Vancouver
  { x: 20.45, y: 55.87 }, // Mexico City
  { x: 30.91, y: 60.06 }, // Port of Spain
  // South America
  { x: 27.27, y: 62.86 }, // Bogotá
  { x: 35, y: 78.22, arc: true }, // São Paulo
  { x: 31.36, y: 83.81 }, // Buenos Aires
  // Europe
  { x: 48.18, y: 34.92, arc: true }, // London
  { x: 49.09, y: 37.71 }, // Paris
  { x: 52.27, y: 33.52 }, // Berlin
  { x: 54.55, y: 34.92 }, // Warsaw
  { x: 47.27, y: 43.3 }, // Madrid
  { x: 53.18, y: 27.94 }, // Stockholm
  // Middle East & Africa
  { x: 64.55, y: 51.68, arc: true }, // Dubai
  { x: 61.36, y: 53.08 }, // Riyadh
  { x: 57.27, y: 48.89 }, // Cairo
  { x: 49.09, y: 62.86 }, // Lagos
  { x: 59.09, y: 65.65 }, // Nairobi
  { x: 56.36, y: 79.62, arc: true }, // Johannesburg
  // Asia-Pacific
  { x: 69.55, y: 55.87 }, // Mumbai
  { x: 77.73, y: 64.25, arc: true }, // Singapore
  { x: 80.91, y: 54.48 }, // Hong Kong
  { x: 88.18, y: 46.09, arc: true }, // Tokyo
  { x: 91.36, y: 83.81, arc: true }, // Sydney
  { x: 98.18, y: 85.21 }, // Auckland
];
const MAP_W = 110;
const MAP_H = 62;
const toMap = (p) => ({ x: (p.x / 100) * MAP_W, y: (p.y / 100) * MAP_H });

const WorldMap = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const hq = toMap(MAP_HQ);
  const arcs = MAP_CLIENTS.filter((c) => c.arc);

  return (
    <div ref={ref} className="rounded-[28px] bg-white p-4 ring-1 ring-az-line sm:p-6">
      <div className="mb-3 flex items-center justify-between px-1">
        <span className="font-jakarta text-sm font-bold text-az-ink">Where our clients are</span>
        <span className="flex items-center gap-1.5 rounded-full bg-az-mist px-3 py-1 text-xs font-semibold text-az-blue ring-1 ring-az-line">
          <Globe2 size={12} /> Clients worldwide
        </span>
      </div>

      <div className="relative aspect-[110/62] w-full">
        <img src={worldDotsMap} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full select-none" draggable="false" />

        <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient id="mapArc" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#4517EA" />
              <stop offset="1" stopColor="#106DFF" />
            </linearGradient>
          </defs>
          {arcs.map((c, i) => {
            const t = toMap(c);
            const dist = Math.hypot(hq.x - t.x, hq.y - t.y);
            const mx = (hq.x + t.x) / 2;
            const my = (hq.y + t.y) / 2 - dist * (0.18 + dist * 0.004); // longer routes arc higher
            return (
              <motion.path
                key={i}
                d={`M ${hq.x} ${hq.y} Q ${mx} ${my} ${t.x} ${t.y}`}
                fill="none"
                stroke="url(#mapArc)"
                strokeWidth="0.3"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={isInView ? { pathLength: 1, opacity: 0.75 } : {}}
                transition={{ duration: 1.3, delay: 0.3 + i * 0.12, ease: [0.45, 0, 0.55, 1] }}
              />
            );
          })}
        </svg>

        {MAP_CLIENTS.map((c, i) => (
          <motion.span
            key={i}
            className="absolute"
            style={{ left: `${c.x}%`, top: `${c.y}%` }}
            initial={{ opacity: 0, scale: 0.3 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.6 + i * 0.04 }}
          >
            <span className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2">
              {c.arc && <span className="demo-ring absolute inset-0 rounded-full bg-az-violet/25" style={{ animationDelay: `${(i % 5) * 0.3}s` }} />}
              <span className={`relative block rounded-full bg-az-violet ring-2 ring-white ${c.arc ? 'h-2.5 w-2.5' : 'h-2 w-2'}`} />
            </span>
          </motion.span>
        ))}

        <motion.div
          className="absolute"
          style={{ left: `${MAP_HQ.x}%`, top: `${MAP_HQ.y}%` }}
          initial={{ opacity: 0, scale: 0.4 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.1 }}
        >
          <span className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2">
            <span className="demo-ring absolute inset-0 rounded-full bg-az-blue/30" />
            <span className="relative block h-4 w-4 rounded-full bg-azync ring-[3px] ring-white shadow-[0_4px_12px_-2px_rgba(16,109,255,0.6)]" />
            <span className="absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-az-ink shadow-[0_6px_16px_-6px_rgba(16,24,40,0.25)] ring-1 ring-az-line">
              {MAP_HQ.name}
              <span className="ml-1.5 rounded-full bg-azync px-1.5 py-px text-[9px] font-bold text-white">HQ</span>
            </span>
          </span>
        </motion.div>
      </div>

      <div className="mt-3 flex flex-wrap gap-2 px-1">
        <span className="flex items-center gap-1.5 rounded-full bg-az-mist px-3 py-1 text-[11px] font-semibold text-az-ink ring-1 ring-az-line">
          <span className="h-2 w-2 rounded-full bg-azync" /> Headquarters
        </span>
        <span className="flex items-center gap-1.5 rounded-full bg-az-mist px-3 py-1 text-[11px] font-semibold text-az-ink ring-1 ring-az-line">
          <span className="h-2 w-2 rounded-full bg-az-violet" /> Clients around the world
        </span>
      </div>
    </div>
  );
};

// ─── Green Review Card ────────────────────────────────────────────────────────
const GreenCard = ({ review, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60, rotateX: 8 }}
      animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, type: 'spring', stiffness: 100 }}
      whileHover={{
        y: -8,
        rotateY: 3,
        boxShadow: '0 20px 60px rgba(57, 211, 83, 0.25)',
        transition: { duration: 0.3 }
      }}
      style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
      className="group relative break-inside-avoid mb-6 cursor-default"
    >
      <div className="relative rounded-2xl overflow-hidden">
        {/* Animated gradient border */}
        <div className="absolute inset-0 rounded-2xl p-[1.5px]"
          style={{
            background: 'linear-gradient(135deg, #39d353, #238636, #0d6624, #39d353)',
            backgroundSize: '300% 300%',
            animation: 'borderShift 4s ease infinite',
          }}
        >
          <div className="h-full w-full rounded-2xl bg-[#0a2418]" />
        </div>

        {/* Hover shimmer */}
        <motion.div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at 30% 20%, rgba(57,211,83,0.15), transparent 60%)' }}
        />

        <div className="relative z-10 p-7">
          {/* Stars + badge */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <motion.div key={i} initial={{ scale: 0 }} animate={isInView ? { scale: 1 } : {}} transition={{ delay: 0.3 + i * 0.06, type: 'spring' }}>
                  <Star size={15} className="text-[#39d353] fill-[#39d353]" />
                </motion.div>
              ))}
            </div>
            <span className="text-[10px] font-bold text-[#39d353] tracking-wider uppercase bg-[#39d353]/10 border border-[#39d353]/25 px-2.5 py-0.5 rounded-full">
              5.0 ★
            </span>
          </div>

          <Quote size={22} className="text-[#39d353]/25 mb-3" />
          <p className="text-white/90 text-[15px] leading-relaxed mb-5 font-medium italic">
            "{review.quote}"
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {review.tags.map(tag => (
              <span key={tag} className="text-[10px] text-[#39d353]/70 bg-[#39d353]/8 px-2 py-0.5 rounded-full border border-[#39d353]/15">
                {tag}
              </span>
            ))}
          </div>

          {/* Footer */}
          <div className="flex items-center gap-3 pt-4 border-t border-[#39d353]/15">
            <div className="w-9 h-9 rounded-full bg-[#39d353]/15 flex items-center justify-center text-lg border border-[#39d353]/25">
              {review.flag}
            </div>
            <div className="flex-1">
              <p className="text-white font-bold text-sm">{review.name}</p>
              <p className="text-[#39d353]/50 text-xs">{review.role}</p>
            </div>
            <BadgeCheck size={17} className="text-[#39d353]" />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// ─── White Review Card ────────────────────────────────────────────────────────
const WhiteCard = ({ review, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60, rotateX: 8 }}
      animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.08, type: 'spring', stiffness: 100 }}
      whileHover={{
        y: -8,
        rotateY: -2,
        boxShadow: '0 20px 60px rgba(33, 150, 243, 0.15)',
        transition: { duration: 0.3 }
      }}
      style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
      className="group relative break-inside-avoid mb-6 cursor-default"
    >
      <div className="relative bg-white rounded-2xl border border-brand-border p-7 overflow-hidden">
        {/* Hover shimmer */}
        <motion.div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at 70% 20%, rgba(33,150,243,0.06), transparent 60%)' }}
        />

        <div className="relative z-10">
          {/* Stars */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <motion.div key={i} initial={{ scale: 0 }} animate={isInView ? { scale: 1 } : {}} transition={{ delay: 0.3 + i * 0.06, type: 'spring' }}>
                  <Star size={15} className="text-amber-400 fill-amber-400" />
                </motion.div>
              ))}
            </div>
            <Quote size={26} className="text-brand-tint fill-brand-tint" />
          </div>

          <p className="text-brand-gray text-[15px] leading-relaxed mb-5 italic">
            "{review.quote}"
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {review.tags.map(tag => (
              <span key={tag} className="text-[10px] text-brand-blue bg-brand-tint px-2 py-0.5 rounded-full border border-brand-border">
                {tag}
              </span>
            ))}
          </div>

          {/* Footer */}
          <div className="flex items-center gap-3 pt-4 border-t border-brand-border">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-blue to-brand-indigo flex items-center justify-center text-lg shadow-sm">
              {review.flag}
            </div>
            <div className="flex-1">
              <p className="text-brand-dark font-bold text-sm">{review.name}</p>
              <p className="text-brand-gray text-xs">{review.role}</p>
            </div>
            <BadgeCheck size={17} className="text-brand-blue" />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// ─── Animated Counter ─────────────────────────────────────────────────────────
const AnimatedStat = ({ icon: Icon, value, label, delay }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8, y: 30 }}
      animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay, type: 'spring', stiffness: 120 }}
      whileHover={{ scale: 1.06, y: -4, transition: { duration: 0.2 } }}
      className="flex items-center gap-3 bg-white border border-brand-border px-5 py-3.5 rounded-2xl shadow-card hover:shadow-brand-lg transition-shadow duration-300"
    >
      <div className="w-10 h-10 bg-brand-tint rounded-xl flex items-center justify-center">
        <Icon size={18} className="text-brand-blue" />
      </div>
      <div className="text-left">
        <p className="text-brand-dark font-bold text-2xl leading-none font-jakarta">{value}</p>
        <p className="text-brand-gray text-xs mt-1">{label}</p>
      </div>
    </motion.div>
  );
};

// ─── Main Page ────────────────────────────────────────────────────────────────
const Reviews = () => {
  const heroRef = useRef(null);
  const isHeroInView = useInView(heroRef, { once: true });
  const { scrollYProgress } = useScroll();
  const bgY = useTransform(scrollYProgress, [0, 1], [0, -100]);

  const greenReviews = allReviews.filter(r => r.isGreen);
  const whiteReviews = allReviews.filter(r => !r.isGreen);

  return (
    <>
      <Helmet>
        <title>Client Reviews | AZync Solutions — Upwork Testimonials</title>
        <meta name="description" content="Read reviews earned by our founders on Upwork across international software projects." />
      </Helmet>

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section ref={heroRef} className="pt-36 pb-24 bg-brand-light relative overflow-hidden">
        {/* Parallax bg blobs */}
        <motion.div style={{ y: bgY }} className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-gradient-soft rounded-full blur-[120px] translate-x-1/3 -translate-y-1/4" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-gradient-soft rounded-full blur-[120px] -translate-x-1/3 translate-y-1/4" />
        </motion.div>

        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, type: 'spring', stiffness: 80 }}
            className="text-center"
          >
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={isHeroInView ? { scale: 1, opacity: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.2, type: 'spring' }}
            >
              <Badge className="mb-6">
                <Globe2 size={14} className="inline mr-1.5 -mt-0.5" />
                Clients Worldwide
              </Badge>
            </motion.div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-jakarta font-bold text-brand-dark mb-6 leading-tight">
              Trusted by Clients{' '}
              <br className="hidden md:block" />
              <span className="text-brand-blue">Worldwide</span>
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={isHeroInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.4 }}
              className="text-brand-gray text-lg md:text-xl max-w-2xl mx-auto mb-14"
            >
              Reviews earned by our founders on Upwork prior to forming AZync Solutions. Visit our <a href="https://www.upwork.com/freelancers/alis775?mp_source=share" target="_blank" rel="noopener noreferrer" className="text-brand-blue underline font-medium">Upwork Profile</a>.
            </motion.p>

            {/* Stats */}
            <div className="flex flex-wrap justify-center gap-4">
              <AnimatedStat icon={Star}   value="5.0"  label="Upwork Rating"  delay={0.3} />
              <AnimatedStat icon={Award}  value="100%" label="Upwork Job Success"   delay={0.4} />
              <AnimatedStat icon={Users}  value="40+"  label="Projects Delivered" delay={0.5} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── MAP + DESCRIPTION ────────────────────────────────── */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left info */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, type: 'spring' }}
            >
              <Badge className="mb-4">Clients Worldwide</Badge>
              <h2 className="text-3xl md:text-4xl font-jakarta font-bold text-brand-dark mb-5">
                Delivering Excellence{' '}
                <span className="text-brand-blue">Across Borders</span>
              </h2>
              <p className="text-brand-gray text-base leading-relaxed mb-6">
                Based in Islamabad, Pakistan, we work with clients across
                North America, Europe, the Caribbean, and beyond, building AI voice agents
                and custom software solutions.
              </p>
              <p className="text-brand-gray text-base leading-relaxed mb-8">
                We deliver AI voice receptionists, custom software integrations, and web applications
                tailored for HVAC companies, startups, and SMBs.
              </p>
              <motion.a
                href="/contact"
                whileHover={{ scale: 1.04, x: 4 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 text-brand-blue font-bold text-sm hover:underline"
              >
                Work with us <ArrowRight size={16} />
              </motion.a>
            </motion.div>

            {/* Right map */}
            <motion.div
              initial={{ opacity: 0, x: 50, scale: 0.95 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2, type: 'spring' }}
              className="relative rounded-[28px] shadow-brand-lg"
            >
              <WorldMap />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── GREEN REVIEWS (First) ────────────────────────────── */}
      <section className="py-24 bg-brand-light relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-brand-gradient-soft rounded-full blur-[150px] pointer-events-none opacity-50" />

        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <h2 className="text-4xl md:text-5xl font-jakarta font-bold text-brand-dark mb-4">
              Client <span className="text-brand-blue">Success Stories</span>
            </h2>
            <div className="h-1 w-24 bg-brand-gradient mx-auto rounded-full" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {greenReviews.map((review, i) => (
              <GreenCard key={review.id} review={review} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── WHITE REVIEWS ────────────────────────────────────── */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <h2 className="text-4xl md:text-5xl font-jakarta font-bold text-brand-dark mb-4">
              More Happy <span className="text-brand-blue">Clients</span>
            </h2>
            <div className="h-1 w-24 bg-brand-gradient mx-auto rounded-full" />
          </motion.div>

          <div className="columns-1 md:columns-2 xl:columns-3 gap-6">
            {whiteReviews.map((review, i) => (
              <WhiteCard key={review.id} review={review} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────── */}
      <section className="py-24 bg-brand-dark relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-brand-gradient-soft blur-[120px] animate-aurora" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-brand-gradient-soft blur-[100px] animate-aurora-slow" />
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, type: 'spring' }}
          >
            <h2 className="text-4xl md:text-5xl font-jakarta font-bold text-white mb-5">
              Ready to Be Our Next{' '}
              <span className="text-brand-blue">Happy Client?</span>
            </h2>
            <p className="text-white/60 text-lg mb-10 max-w-xl mx-auto">
              Let's build something great together. Get in touch today.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <motion.a
                href="/contact"
                whileHover={{ scale: 1.06, y: -3 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 bg-brand-gradient text-white font-bold px-8 py-4 rounded-xl shadow-brand hover:shadow-brand-lg transition-all"
              >
                Start a Project <ArrowRight size={18} />
              </motion.a>
              {!isPageHidden('/hire-us') && (
                <motion.a
                  href="/hire-us"
                  whileHover={{ scale: 1.06, y: -3 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white font-bold px-8 py-4 rounded-xl hover:bg-white/15 transition-all"
                >
                  Hire Our Team
                </motion.a>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Keyframe for green card border animation */}
      <style>{`
        @keyframes borderShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
      `}</style>
    </>
  );
};

export default Reviews;
