import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Clapperboard } from 'lucide-react';
import { videos } from '../../data/videos';
import RevealText from '../ui/RevealText';
import Badge from '../ui/Badge';
import { cn } from '../../utils/cn';

const PosterFallback = ({ title }) => (
  <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(90%_70%_at_30%_20%,#1E3A8A,#050915)]">
    <div className="flex flex-col items-center gap-3 text-white/70">
      <Clapperboard size={36} aria-hidden="true" />
      <span className="px-6 text-center font-jakarta text-sm font-semibold">{title}</span>
    </div>
  </div>
);

const Equalizer = () => (
  <span className="absolute inset-0 flex items-center justify-center gap-[3px] bg-black/45" aria-hidden="true">
    {[0, 0.2, 0.4, 0.1].map((d) => (
      <span key={d} className="h-4 w-[3px] origin-bottom rounded-full bg-white animate-eq" style={{ animationDelay: `${d}s` }} />
    ))}
  </span>
);

const FeaturedPlayer = ({ video, playing, onPlay, onEnded }) => {
  const portrait = video.orientation === 'portrait';
  return (
    <div className="relative rounded-[28px] bg-[#050915] p-1.5 shadow-[0_40px_120px_-40px_rgba(21,101,192,0.55)] ring-1 ring-black/5 md:p-2">
      <div className="relative aspect-video overflow-hidden rounded-[22px] bg-[#050915]">
        {video.poster && (
          <img src={video.poster} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-125 object-cover opacity-40 blur-2xl" />
        )}
        <AnimatePresence mode="wait" initial={false}>
          {playing ? (
            <motion.video
              key={`v-${video.id}`}
              src={video.src}
              poster={video.poster || undefined}
              controls
              autoPlay
              playsInline
              preload="auto"
              onEnded={onEnded}
              className="relative h-full w-full object-contain"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              Your browser can’t play this video.
            </motion.video>
          ) : (
            <motion.button
              key={`p-${video.id}`}
              type="button"
              onClick={onPlay}
              aria-label={`Play film: ${video.title}${video.duration ? ` (${video.duration})` : ''}`}
              className="group absolute inset-0 cursor-pointer text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-sky-400"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {video.poster ? (
                <img
                  src={video.poster}
                  alt=""
                  className={cn(
                    'absolute h-full',
                    portrait ? 'left-1/2 w-auto -translate-x-1/2 shadow-2xl' : 'inset-0 w-full object-cover animate-kenburns',
                  )}
                />
              ) : (
                <PosterFallback title={video.title} />
              )}
              <span className="absolute inset-0 bg-[#050915]/10 transition-colors duration-300 group-hover:bg-[#050915]/30" />

              <span className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center">
                <span className="absolute h-20 w-20 rounded-full bg-white/40 animate-ping-slow md:h-24 md:w-24" />
                <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white text-brand-deep shadow-[0_20px_60px_-10px_rgba(33,150,243,0.8)] transition-transform duration-300 group-hover:scale-110 md:h-20 md:w-20">
                  <Play size={28} className="ml-1 fill-current" />
                </span>
              </span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={video.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-2 px-4 pb-4 pt-5 md:flex-row md:items-end md:justify-between md:gap-8 md:px-6 md:pb-5"
        >
          <div className="min-w-0">
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#86BFFF]">{video.tag}</span>
              {video.duration && <span className="text-xs font-semibold tabular-nums text-slate-400">{video.duration}</span>}
            </div>
            <h3 className="mt-3 font-jakarta text-xl font-bold leading-tight text-white md:text-2xl">{video.title}</h3>
          </div>
          {video.description && <p className="max-w-md text-sm leading-relaxed text-slate-400 md:text-right">{video.description}</p>}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

const VideoShowcase = ({ id = 'films' }) => {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  if (!videos.length) return null;
  const video = videos[active];

  const select = (i) => {
    setActive(i);
    setPlaying(true);
  };

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="relative overflow-hidden bg-brand-light py-24 md:py-32">
      <div aria-hidden="true" className="bg-grid-light pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_50%_at_50%_0%,black,transparent)]" />
      <div className="container relative mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-3xl text-center md:mb-16">
          <Badge className="mb-5">Product films</Badge>
          <RevealText
            id={`${id}-title`}
            text="Watch our systems"
            highlight="in action."
            highlightClassName="text-gradient-animated"
            className="font-jakarta text-4xl font-extrabold leading-[1.05] tracking-tight text-brand-dark md:text-5xl lg:text-6xl"
          />
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-6 text-lg leading-relaxed text-brand-gray"
          >
            Short films of the voice agents, automations and pipelines we design, build and animate in-house.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 48 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ type: 'spring', stiffness: 70, damping: 18 }}
          className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start"
        >
          <FeaturedPlayer video={video} playing={playing} onPlay={() => setPlaying(true)} onEnded={() => setPlaying(false)} />

          <ol className="flex flex-col gap-2 lg:max-h-[340px] lg:overflow-y-auto lg:pr-1 xl:max-h-[490px]" aria-label="Film list">
            {videos.map((v, i) => {
              const isActive = i === active;
              return (
                <li key={v.id}>
                  <button
                    type="button"
                    onClick={() => select(i)}
                    aria-current={isActive ? 'true' : undefined}
                    className={cn(
                      'group relative flex w-full cursor-pointer items-center gap-4 rounded-2xl p-2.5 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue',
                      isActive ? 'bg-white shadow-card ring-1 ring-brand-blue/25' : 'hover:bg-white/70',
                    )}
                  >
                    {isActive && (
                      <motion.span layoutId={`${id}-active`} className="absolute -left-1 bottom-4 top-4 w-1 rounded-full bg-brand-gradient" />
                    )}
                    <span className="relative aspect-video w-32 shrink-0 overflow-hidden rounded-xl bg-[#050915]">
                      {v.poster ? (
                        <img
                          src={v.poster}
                          alt=""
                          loading="lazy"
                          className={cn(
                            'h-full w-full transition-transform duration-500 group-hover:scale-105',
                            v.orientation === 'portrait' ? 'object-contain' : 'object-cover',
                          )}
                        />
                      ) : (
                        <PosterFallback title="" />
                      )}
                      {v.duration && (
                        <span className="absolute bottom-1 right-1 rounded-md bg-black/75 px-1.5 py-0.5 text-[11px] font-semibold tabular-nums text-white">
                          {v.duration}
                        </span>
                      )}
                      {isActive && playing && <Equalizer />}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-deep">{v.tag}</span>
                      <span className="mt-1 block font-jakarta text-[15px] font-bold leading-snug text-brand-dark">{v.title}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </motion.div>
      </div>
    </section>
  );
};

export default VideoShowcase;
