import React from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../components/Seo';
import { btnPrimary, btnSecondary } from '../components/ui';

export const NotFound: React.FC = () => {
  usePageMeta('/404', { noindex: true });
  return (
    <main id="main" className="px-4 md:px-8 pt-36 pb-24 min-h-[70vh]">
      <div className="max-w-2xl mx-auto text-center">
        <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">404</p>
        <h1 className="mt-2 text-4xl md:text-5xl font-display font-bold text-slate-900 dark:text-white">Page not found</h1>
        <p className="mt-4 text-lg text-slate-700 dark:text-slate-300">This page has moved or never existed.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/" className={btnPrimary}>Go to home</Link>
          <Link to="/work" className={btnSecondary}>See all work</Link>
        </div>
      </div>
    </main>
  );
};
