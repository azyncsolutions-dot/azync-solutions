import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Badge from '../ui/Badge';
import CalendlyEmbed from '../ui/CalendlyEmbed';
import ContactFAQ from '../sections/ContactFAQ';
import { PRELOAD_EVENT, preloadBooking } from '../../utils/calendly';

/**
 * One persistent Calendly calendar for the whole site, rendered by the Layout.
 *
 * - On /contact it is shown in place as the "Book a call" section (#book),
 *   followed by the Contact FAQ, so the calendar sits above the FAQ.
 * - On every other page it loads quietly off-screen once the browser is idle
 *   (or as soon as someone hovers a "Book a Call" button).
 *
 * Because the Layout never unmounts between pages and the element tree never
 * changes shape, the Calendly iframe is never re-created: by the time a visitor
 * reaches the calendar it is already loaded.
 */
const BookingDock = () => {
  const { pathname } = useLocation();
  const docked = pathname === '/contact';
  const [warm, setWarm] = useState(false);
  const [rendered, setRendered] = useState(false); // Calendly finished its first render

  useEffect(() => {
    const go = () => setWarm(true);
    window.addEventListener(PRELOAD_EVENT, go);
    return () => window.removeEventListener(PRELOAD_EVENT, go);
  }, []);

  // Visiting /contact also counts as "warm", so the calendar stays mounted (and
  // loaded) when the visitor moves on to other pages.
  useEffect(() => {
    if (docked) preloadBooking();
  }, [docked]);

  if (!docked && !warm) return null;

  return (
    <>
      <section
        id={docked ? 'book' : undefined}
        aria-labelledby={docked ? 'book-title' : undefined}
        aria-hidden={docked ? undefined : true}
        inert={docked ? undefined : true}
        className={
          docked
            ? 'scroll-mt-24 bg-white py-24'
            : rendered
              ? // Parked: fully rendered, now moved off-screen so the browser spends nothing on it.
                'pointer-events-none fixed left-[-10000px] top-0 w-[min(1088px,calc(100vw-32px))] select-none opacity-0'
              : // Rendering: inside the viewport (Chrome pauses rendering of off-screen third-party
                // frames) but fully transparent, behind the page and non-interactive. Same width as
                // when shown, so Calendly lays out and sizes itself exactly as it will appear.
                'pointer-events-none fixed left-0 top-0 -z-10 w-[min(1088px,calc(100vw-32px))] select-none opacity-0'
        }
      >
        <div className={docked ? 'container mx-auto max-w-6xl px-4 md:px-6 lg:px-8' : ''}>
          <div className={docked ? 'mb-10 text-center' : 'hidden'}>
            <Badge className="mb-4">Book a call</Badge>
            <h2 id="book-title" className="mb-4 font-jakarta text-3xl font-bold text-brand-dark md:text-5xl">
              Pick a time that suits you
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-brand-gray">
              A free 30-minute call to talk through your project, see Riley in action and agree on clear next steps.
            </p>
          </div>
          <CalendlyEmbed visible={docked} onReady={() => setRendered(true)} />
        </div>
      </section>
      {/* Second child, so the calendar section above keeps its place (and its iframe) when this toggles. */}
      {docked && <ContactFAQ />}
    </>
  );
};

export default BookingDock;
