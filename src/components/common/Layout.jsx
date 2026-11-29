import { useEffect, useLayoutEffect, useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';
import { Outlet, useLocation, useNavigationType } from 'react-router-dom';
import { usePauseOffscreen } from '../../hooks/usePauseOffscreen';
import { preloadContactPage } from '../../utils/calendly';
import BookingDock from './BookingDock';

// Once the page has finished loading and the browser is idle, preload our own Contact
// page code. Calendly itself only loads once a visitor shows booking interest.
const usePreloadContactWhenIdle = () => {
  useEffect(() => {
    let idleId;
    let timer;
    const schedule = () => {
      if ('requestIdleCallback' in window) idleId = window.requestIdleCallback(preloadContactPage, { timeout: 4000 });
      else timer = setTimeout(preloadContactPage, 2500);
    };
    if (document.readyState === 'complete') schedule();
    else window.addEventListener('load', schedule, { once: true });
    return () => {
      window.removeEventListener('load', schedule);
      if (idleId && 'cancelIdleCallback' in window) window.cancelIdleCallback(idleId);
      clearTimeout(timer);
    };
  }, []);
};

// Start every new page at the top. Links to a section (/contact#book, /riley#preview) are
// scrolled by their page instead, and Back/Forward keep the browser's own scroll restore.
const useScrollToTopOnNavigate = () => {
  const { pathname, hash } = useLocation();
  const navType = useNavigationType();
  useLayoutEffect(() => {
    if (hash || navType === 'POP') return;
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, hash, navType]);
};

// Bound straight to scroll progress (no spring), so it costs nothing between scrolls.
const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: scrollYProgress }}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#22D3EE] via-brand-blue to-brand-indigo"
    />
  );
};

const Layout = () => {
  const mainRef = useRef(null);
  usePauseOffscreen(mainRef);
  usePreloadContactWhenIdle();
  useScrollToTopOnNavigate();
  return (
    <div className="flex flex-col min-h-screen">
      <ScrollProgress />
      <Navbar />
      <main ref={mainRef} className="flex-grow pt-[80px]">
        <Outlet />
        <BookingDock />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
