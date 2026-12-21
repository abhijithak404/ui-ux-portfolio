import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { ContactFooter } from './components/Footer';
import { Home } from './pages/Home';
import { CaseStudy } from './pages/CaseStudy';
import { WorkArchive } from './pages/WorkArchive';
import { NotFound } from './pages/NotFound';
import routes from './content/routes.json';

/** Scroll to the top on page change, or to the #section when a hash is present. */
const ScrollManager: React.FC = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    const id = decodeURIComponent(hash.slice(1));
    // Wait a frame so the target page has rendered.
    const raf = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
    return () => cancelAnimationFrame(raf);
  }, [pathname, hash]);
  return null;
};

const LEGACY = routes.legacy as Record<string, string>;

const App: React.FC = () => (
  <BrowserRouter>
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-3 focus:rounded-full focus:bg-slate-900 focus:text-white"
      >
        Skip to content
      </a>
      <ScrollManager />
      <div className="min-h-screen bg-white dark:bg-dark-950 text-slate-900 dark:text-slate-100 font-sans">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<WorkArchive />} />
          <Route path="/work/:slug" element={<CaseStudy kind="professional" />} />
          <Route path="/concepts" element={<Navigate to={{ pathname: '/', hash: '#concepts' }} replace />} />
          <Route path="/concepts/:slug" element={<CaseStudy kind="concept" />} />
          {Object.entries(LEGACY).map(([from, to]) => (
            <Route key={from} path={from} element={<Navigate to={to} replace />} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes>
        <ContactFooter />
      </div>
    </MotionConfig>
  </BrowserRouter>
);

export default App;
