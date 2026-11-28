import { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';
import { Outlet } from 'react-router-dom';
import { usePauseOffscreen } from '../../hooks/usePauseOffscreen';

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
  return (
    <div className="flex flex-col min-h-screen">
      <ScrollProgress />
      <Navbar />
      <main ref={mainRef} className="flex-grow pt-[80px]">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
