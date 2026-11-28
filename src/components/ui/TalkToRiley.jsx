import { Mic, ArrowUpRight } from 'lucide-react';
import { RILEY_LIVE_URL } from '../../data/site';
import { cn } from '../../utils/cn';

/**
 * Opens the live Riley voice demo in a new tab. Styled in the AZync logo gradient
 * (#106DFF → #4517EA). tone="light" | "dark" set the focus-ring offset for the
 * background it sits on; tone="link" is the inline text-link version.
 */
const TalkToRiley = ({ tone = 'light', className, children = 'Talk to Riley live' }) => {
  if (tone === 'link') {
    return (
      <a
        href={RILEY_LIVE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          'group/talk inline-flex w-fit items-center gap-1.5 rounded-lg text-sm font-semibold text-az-blue transition-colors hover:text-az-violet focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-az-blue',
          className,
        )}
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inset-0 animate-ping rounded-full bg-az-blue opacity-50 motion-reduce:animate-none" />
          <span className="relative h-2 w-2 rounded-full bg-azync" />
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
        'group/talk relative inline-flex items-center gap-3 rounded-[12px] bg-azync py-2.5 pl-2.5 pr-5 font-inter text-[15px] font-semibold text-white shadow-[0_10px_28px_-10px_rgba(16,109,255,0.75)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-10px_rgba(69,23,234,0.6)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-az-blue focus-visible:ring-offset-2',
        tone === 'dark' && 'focus-visible:ring-white focus-visible:ring-offset-brand-dark',
        className,
      )}
    >
      <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white ring-1 ring-white/30">
        <span className="absolute inset-0 animate-ping-slow rounded-full bg-white/30" />
        <Mic size={15} className="relative" />
      </span>
      {children}
      <ArrowUpRight size={16} className="opacity-80 transition-transform duration-300 group-hover/talk:-translate-y-0.5 group-hover/talk:translate-x-0.5" />
    </a>
  );
};

export default TalkToRiley;
