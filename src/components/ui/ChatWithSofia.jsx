import { Link, useLocation } from 'react-router-dom';
import { MessageCircle, ArrowDown, ArrowUpRight } from 'lucide-react';
import { preloadSofia, sofiaIntent } from '../../utils/sofiaChat';
import { cn } from '../../utils/cn';

/**
 * Takes the visitor to the live Sofía chat (/sofia#live), loading her on hover/focus/touch so
 * she's ready on arrival. On the Sofía page itself it just scrolls to the chat.
 * Same look as <TalkToRiley />: tone="light" | "dark" buttons, tone="link" inline link.
 */
const ChatWithSofia = ({ tone = 'light', className, children = 'Chat with Sofía live' }) => {
  const { pathname } = useLocation();
  const here = pathname === '/sofia';

  const onClick = (e) => {
    preloadSofia();
    if (here) {
      e.preventDefault();
      document.getElementById('live')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const Arrow = here ? ArrowDown : ArrowUpRight;

  if (tone === 'link') {
    return (
      <Link
        to="/sofia#live"
        {...sofiaIntent}
        onClick={onClick}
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
        <Arrow size={15} className="transition-transform duration-300 group-hover/talk:-translate-y-0.5 group-hover/talk:translate-x-0.5" />
      </Link>
    );
  }

  return (
    <Link
      to="/sofia#live"
      {...sofiaIntent}
      onClick={onClick}
      className={cn(
        'group/talk relative inline-flex items-center gap-3 rounded-[12px] bg-azync py-2.5 pl-2.5 pr-5 font-inter text-[15px] font-semibold text-white shadow-[0_10px_28px_-10px_rgba(16,109,255,0.75)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-10px_rgba(69,23,234,0.6)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-az-blue focus-visible:ring-offset-2',
        tone === 'dark' && 'focus-visible:ring-white focus-visible:ring-offset-brand-dark',
        className,
      )}
    >
      <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white ring-1 ring-white/30">
        <span className="absolute inset-0 animate-ping-slow rounded-full bg-white/30" />
        <MessageCircle size={15} className="relative" />
      </span>
      {children}
      <Arrow size={16} className="opacity-80 transition-transform duration-300 group-hover/talk:-translate-y-0.5 group-hover/talk:translate-x-0.5" />
    </Link>
  );
};

export default ChatWithSofia;
