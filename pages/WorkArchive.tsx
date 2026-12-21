import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { ALL_WORK } from '../content/work';
import { WorkTag } from '../types';
import { usePageMeta } from '../components/Seo';
import { Eyebrow, WorkCard } from '../components/ui';

const FILTERS: ('All' | WorkTag)[] = ['All', 'CRM & dashboards', 'Mobile apps', 'Websites', 'Concepts'];

export const WorkArchive: React.FC = () => {
  usePageMeta('/work');
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All');
  const items = filter === 'All' ? ALL_WORK : ALL_WORK.filter((w) => w.tags.includes(filter));
  const pro = items.filter((w) => w.kind === 'professional');
  const concepts = items.filter((w) => w.kind === 'concept');

  return (
    <main id="main" className="px-4 md:px-8 pt-28 md:pt-36 pb-20">
      <div className="max-w-6xl mx-auto">
        <Link to={{ pathname: '/', hash: '#work' }} className="inline-flex items-center gap-2 min-h-[44px] text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white font-medium">
          <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Back to home
        </Link>
        <header className="mt-6 mb-10 max-w-3xl">
          <Eyebrow>All work</Eyebrow>
          <h1 className="text-4xl md:text-6xl font-display font-bold text-slate-900 dark:text-white leading-[1.08]">
            Shipped products and concepts
          </h1>
          <p className="mt-5 text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
            {ALL_WORK.filter((w) => w.kind === 'professional').length} professional projects and{' '}
            {ALL_WORK.filter((w) => w.kind === 'concept').length} self-initiated concepts. BillerQ CRM is the largest.
          </p>
        </header>

        <div role="group" aria-label="Filter work" className="flex flex-wrap gap-2 mb-10">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={`min-h-[44px] px-4 rounded-full text-sm font-semibold transition-colors ${
                filter === f
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {pro.length > 0 && (
          <section aria-labelledby="pro-heading">
            <h2 id="pro-heading" className="text-2xl font-display font-bold text-slate-900 dark:text-white mb-6">Professional work</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pro.map((w) => <WorkCard key={w.slug} item={w} />)}
            </div>
          </section>
        )}
        {concepts.length > 0 && (
          <section aria-labelledby="concept-heading" className="mt-16">
            <h2 id="concept-heading" className="text-2xl font-display font-bold text-slate-900 dark:text-white mb-6">Concept projects — self-initiated</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {concepts.map((w) => <WorkCard key={w.slug} item={w} />)}
            </div>
          </section>
        )}
      </div>
    </main>
  );
};
