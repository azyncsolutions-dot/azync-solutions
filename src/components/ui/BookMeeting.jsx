import { Link } from 'react-router-dom';
import { ArrowRight, CalendarCheck } from 'lucide-react';
import { bookingIntent } from '../../utils/calendly';
import { cn } from '../../utils/cn';

/**
 * White "Book a Meeting" button that pairs with <TalkToRiley />: same shape and size.
 * Opens the Calendly calendar on /contact#book and preloads it on hover/focus/touch.
 */
const BookMeeting = ({ className, children = 'Book a Meeting' }) => (
  <Link
    to="/contact#book"
    {...bookingIntent}
    className={cn(
      'group/book inline-flex items-center gap-3 rounded-[12px] bg-white py-2.5 pl-2.5 pr-5 font-inter text-[15px] font-semibold text-az-ink shadow-[0_10px_28px_-14px_rgba(16,64,180,0.35)] ring-1 ring-az-line transition-all duration-300 hover:-translate-y-0.5 hover:text-az-blue hover:ring-az-blue/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-az-blue focus-visible:ring-offset-2',
      className,
    )}
  >
    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-az-tint text-az-blue ring-1 ring-az-edge">
      <CalendarCheck size={15} aria-hidden="true" />
    </span>
    {children}
    <ArrowRight size={16} aria-hidden="true" className="opacity-70 transition-transform duration-300 group-hover/book:translate-x-0.5" />
  </Link>
);

export default BookMeeting;
