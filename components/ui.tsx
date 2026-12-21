import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Download, ExternalLink } from 'lucide-react';
import { CaseStudy, Img } from '../types';
import { workPath } from '../content/work';
import { PROFILE } from '../content/site';
import { track } from './Seo';

export const Eyebrow: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p className="text-sm font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-4">{children}</p>
);

export const SectionHeading: React.FC<{ eyebrow: string; title: string; intro?: string; id?: string }> = ({
  eyebrow, title, intro, id,
}) => (
  <div className="mb-10 md:mb-14 max-w-3xl">
    <Eyebrow>{eyebrow}</Eyebrow>
    <h2 id={id} className="text-3xl md:text-5xl font-display font-bold text-slate-900 dark:text-white leading-tight">
      {title}
    </h2>
    {intro && <p className="mt-4 text-lg text-slate-600 dark:text-slate-300 leading-relaxed">{intro}</p>}
  </div>
);

export const StatusBadge: React.FC<{ status: CaseStudy['status'] }> = ({ status }) => {
  const styles =
    status === 'Live'
      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300'
      : status === 'Shipped'
        ? 'bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-300'
        : 'bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-200';
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${styles}`}>
      {status === 'Live' && <span className="w-1.5 h-1.5 rounded-full bg-current" aria-hidden="true" />}
      {status === 'Concept' ? 'Concept project' : status}
    </span>
  );
};

export const Tag: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
    {children}
  </span>
);

export const Picture: React.FC<{ image: Img; className?: string; eager?: boolean; sizes?: string }> = ({
  image, className = '', eager, sizes,
}) => (
  <img
    src={image.src}
    alt={image.alt}
    width={image.width}
    height={image.height}
    loading={eager ? 'eager' : 'lazy'}
    decoding="async"
    sizes={sizes}
    className={className}
  />
);

/** Project card used on the home page and the work archive. No truncated text: copy is written short. */
export const WorkCard: React.FC<{ item: CaseStudy; headingLevel?: 'h3' | 'h2' }> = ({ item, headingLevel = 'h3' }) => {
  const H = headingLevel;
  const href = workPath(item);
  return (
    <article className="group relative flex flex-col rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden hover:shadow-xl hover:border-slate-300 dark:hover:border-slate-700 transition-[box-shadow,border-color] duration-300">
      <div className="aspect-[16/10] bg-slate-100 dark:bg-slate-800 overflow-hidden">
        <Picture image={item.cover} className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500" />
      </div>
      <div className="flex flex-col flex-1 p-6">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <StatusBadge status={item.status} />
          <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">{item.year}</span>
        </div>
        <H className="text-xl md:text-2xl font-display font-bold text-slate-900 dark:text-white">
          <Link to={href} className="after:absolute after:inset-0 focus:outline-none">
            {item.title}
          </Link>
        </H>
        <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mt-1">{item.what}</p>
        <p className="mt-4 text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed">{item.summary}</p>
        <p className="mt-2 text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed">{item.contribution}</p>
        <p className="mt-2 text-[15px] font-medium text-slate-900 dark:text-white leading-relaxed">{item.result}</p>
        <div className="flex flex-wrap gap-1.5 mt-5">
          <Tag>{item.role}</Tag>
          {item.platforms.map((p) => <Tag key={p}>{p}</Tag>)}
        </div>
        <span className="mt-auto pt-6 inline-flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
          Read case study <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
        </span>
      </div>
    </article>
  );
};

/** Downloads the resume, or with `newTab` opens the PDF in a new browser tab. */
export const ResumeButton: React.FC<{ className?: string; label?: string; source: string; newTab?: boolean }> = ({
  className = '', label = 'Download resume', source, newTab,
}) => (
  <a
    href={PROFILE.resume}
    {...(newTab
      ? { target: '_blank', rel: 'noopener noreferrer', 'aria-label': `${label} (PDF, opens in a new tab)` }
      : { download: PROFILE.resumeFileName })}
    onClick={() => track(newTab ? 'resume_view' : 'resume_download', { source })}
    className={`inline-flex items-center justify-center gap-2 min-h-[44px] ${className}`}
  >
    {newTab ? <ExternalLink className="w-4 h-4" aria-hidden="true" /> : <Download className="w-4 h-4" aria-hidden="true" />}
    {label}
  </a>
);

export const btnPrimary =
  'inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-full bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-semibold hover:bg-slate-700 dark:hover:bg-slate-200 transition-colors';
export const btnSecondary =
  'inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-full border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors';
