import { Mic, ArrowUpRight } from 'lucide-react';
import { RILEY_LIVE_URL } from '../../data/site';
import { cn } from '../../utils/cn';

/**
 * Opens the live Riley voice demo in a new tab.
 * tone="light" for light backgrounds, tone="dark" for dark sections, tone="link" for inline text links.
 */
const TalkToRiley = ({ tone = 'light', className, children = 'Talk to Riley live' }) => {
  if (tone === 'link') {
    return (
      <a
        href={RILEY_LIVE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          'group/talk inline-flex w-fit items-center gap-1.5 rounded-lg text-sm font-semibold text-emerald-600 transition-colors hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500',
          className,
        )}
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />
          <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
        </span>
        {children}
        <ArrowUpRight size={15} className="transition-transform duration-300 group-hover/talk:-translate-y-0.5 group-hover/talk:translate-x-0.5" />
      </a>
    );
  }
  return (
    <a
      href={RILEY_LIVE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'group/talk relative inline-flex items-center gap-3 rounded-[12px] py-2.5 pl-2.5 pr-5 font-inter text-[15px] font-semibold transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
        tone === 'dark'
          ? 'bg-white text-[#050915] shadow-[0_10px_40px_-10px_rgba(52,211,153,0.6)] focus-visible:ring-emerald-400 focus-visible:ring-offset-[#050915]'
          : 'bg-[#0B1430] text-white shadow-[0_10px_30px_-8px_rgba(11,20,48,0.6)] hover:shadow-[0_14px_40px_-8px_rgba(33,150,243,0.55)] focus-visible:ring-brand-blue',
        className,
      )}
    >
      <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 text-white">
        <span className="absolute inset-0 animate-ping-slow rounded-full bg-emerald-400/60" />
        <Mic size={15} className="relative" />
      </span>
      {children}
      <ArrowUpRight size={16} className="opacity-60 transition-transform duration-300 group-hover/talk:-translate-y-0.5 group-hover/talk:translate-x-0.5" />
    </a>
  );
};

export default TalkToRiley;
