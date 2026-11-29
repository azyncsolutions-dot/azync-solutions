import { useEffect, useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';
import { Outlet } from 'react-router-dom';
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
