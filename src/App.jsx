import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { MotionConfig } from 'framer-motion';
import Layout from './components/common/Layout';
import { isPageHidden } from './data/site';

// Lazy load pages for better performance
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const Portfolio = lazy(() => import('./pages/Portfolio'));
const CaseStudy = lazy(() => import('./pages/CaseStudy'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const Contact = lazy(() => import('./pages/Contact'));
const HireUs = lazy(() => import('./pages/HireUs'));
const NotFound = lazy(() => import('./pages/NotFound'));
const Reviews = lazy(() => import('./pages/Reviews'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Terms = lazy(() => import('./pages/Terms'));
const Riley = lazy(() => import('./pages/Riley'));
const Sofia = lazy(() => import('./pages/Sofia'));
// Dev-only frame inspector for the Remotion compositions (stripped from production builds)
const FramesPreview = import.meta.env.DEV ? lazy(() => import('./dev/FramesPreview')) : null;
const DemosPreview = import.meta.env.DEV ? lazy(() => import('./dev/DemosPreview')) : null;

// Simple loading fallback
const LoadingFallback = () => (
  <div className="min-h-screen flex flex-col items-center justify-center bg-brand-light">
    <div className="w-16 h-16 rounded-2xl bg-brand-gradient shadow-brand animate-pulse flex items-center justify-center">
      <div className="w-8 h-8 rounded-full border-4 border-white border-t-transparent animate-spin" />
    </div>
    <p className="mt-4 font-jakarta font-bold text-brand-blue tracking-widest text-sm uppercase">Loading</p>
  </div>
);

const App = () => {
  return (
    <HelmetProvider>
      {/* Every Framer Motion animation honours the visitor's reduced-motion setting */}
      <MotionConfig reducedMotion="user">
      <Router>
        <Suspense fallback={<LoadingFallback />}>
          <Routes>
            {FramesPreview && <Route path="__frames" element={<FramesPreview />} />}
            {DemosPreview && <Route path="__demos" element={<DemosPreview />} />}
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="about" element={isPageHidden('/about') ? <Navigate to="/" replace /> : <About />} />
              <Route path="services" element={<Services />} />
              <Route path="portfolio" element={<Portfolio />} />
              <Route path="portfolio/:slug" element={<CaseStudy />} />
              <Route path="blog" element={<Blog />} />
              <Route path="blog/:slug" element={<BlogPost />} />
              <Route path="contact" element={<Contact />} />
              <Route path="hire-us" element={isPageHidden('/hire-us') ? <Navigate to="/" replace /> : <HireUs />} />
              <Route path="reviews" element={<Reviews />} />
              <Route path="riley" element={<Riley />} />
              <Route path="sofia" element={<Sofia />} />
              <Route path="privacy" element={<Privacy />} />
              <Route path="terms" element={<Terms />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Suspense>
      </Router>
      </MotionConfig>
    </HelmetProvider>
  );
};

export default App;
