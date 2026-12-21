import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Globe, Smartphone, Figma } from 'lucide-react';
import { ALL_WORK, workPath } from '../content/work';
import { Img, WorkKind, WorkLink } from '../types';
import { usePageMeta } from '../components/Seo';
import { Eyebrow, StatusBadge, Picture, btnSecondary } from '../components/ui';
import { NotFound } from './NotFound';

const LinkIcon: React.FC<{ kind: WorkLink['kind'] }> = ({ kind }) => {
  if (kind === 'figma') return <Figma className="w-4 h-4" aria-hidden="true" />;
  if (kind === 'android' || kind === 'ios') return <Smartphone className="w-4 h-4" aria-hidden="true" />;
  return <Globe className="w-4 h-4" aria-hidden="true" />;
};

const Figure: React.FC<{ image: Img; eager?: boolean }> = ({ image, eager }) => (
  <figure>
    <div className="rounded-2xl md:rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
      <Picture image={image} eager={eager} className="w-full h-auto block" sizes="(min-width: 1152px) 1152px, 100vw" />
    </div>
    {image.caption && (
      <figcaption className="mt-3 text-[15px] text-slate-600 dark:text-slate-400 leading-relaxed">{image.caption}</figcaption>
    )}
  </figure>
);

const Block: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <section className="grid md:grid-cols-12 gap-4 md:gap-10 py-10 border-t border-slate-200 dark:border-slate-800">
    <h2 className="md:col-span-4 text-2xl font-display font-bold text-slate-900 dark:text-white">{title}</h2>
    <div className="md:col-span-8 text-lg text-slate-700 dark:text-slate-300 leading-relaxed space-y-4">{children}</div>
  </section>
);

const ItemGrid: React.FC<{ items: { name: string; text: string }[] }> = ({ items }) => (
  <ul className="grid sm:grid-cols-2 gap-4 !mt-0">
    {items.map((i) => (
      <li key={i.name} className="rounded-2xl border border-slate-200 dark:border-slate-800 p-5">
        <h3 className="font-semibold text-slate-900 dark:text-white text-base">{i.name}</h3>
        <p className="mt-1 text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed">{i.text}</p>
      </li>
    ))}
  </ul>
);

export const CaseStudy: React.FC<{ kind: WorkKind }> = ({ kind }) => {
  const { slug } = useParams<{ slug: string }>();
  const c = ALL_WORK.find((w) => w.slug === slug && w.kind === kind);
  usePageMeta(c ? workPath(c) : '/404', { noindex: !c });
  if (!c) return <NotFound />;

  const list = ALL_WORK.filter((w) => w.kind === c.kind);
  const next = list[(list.indexOf(c) + 1) % list.length];
  const backHash = c.kind === 'concept' ? 'concepts' : 'work';
  const backLabel = c.kind === 'concept' ? 'Back to concept projects' : 'Back to work';

  const meta: { label: string; value: string }[] = [
    { label: 'Role', value: c.role },
    { label: 'Year', value: c.year },
    { label: 'Platform', value: c.platforms.join(', ') },
    { label: 'Team', value: c.team },
    ...(c.users ? [{ label: 'Users', value: c.users }] : []),
    { label: 'Status', value: c.status === 'Concept' ? 'Concept' : c.status },
  ];

  return (
    // key forces a fresh tree per project so the previous project's image never flashes.
    <main id="main" key={c.slug} className="px-4 md:px-8 pt-28 md:pt-36 pb-20">
      <article className="max-w-6xl mx-auto">
        <Link
          to={{ pathname: '/', hash: `#${backHash}` }}
          className="inline-flex items-center gap-2 min-h-[44px] text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white font-medium"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" /> {backLabel}
        </Link>

        <header className="mt-6 mb-10">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <StatusBadge status={c.status} />
            <span className="text-sm font-semibold text-slate-600 dark:text-slate-400">{c.client}</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold text-slate-900 dark:text-white leading-[1.08]">{c.title}</h1>
          <p className="mt-3 text-xl md:text-2xl text-slate-600 dark:text-slate-400">{c.what}</p>
          <p className="mt-6 text-lg md:text-xl text-slate-700 dark:text-slate-300 leading-relaxed max-w-3xl">
            {c.summary} {c.contribution}
          </p>
          {c.kind === 'concept' && (
            <p className="mt-4 inline-block rounded-xl bg-amber-50 dark:bg-amber-900/20 text-amber-900 dark:text-amber-200 px-4 py-2 text-sm font-medium">
              Concept project — self-initiated. Not client work; numbers shown in mockups are illustrative.
            </p>
          )}

          <dl className="mt-8 flex flex-wrap gap-px rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-200 dark:bg-slate-800">
            {meta.map((m) => (
              <div key={m.label} className="flex-1 basis-[150px] bg-white dark:bg-slate-900 p-4">
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">{m.label}</dt>
                <dd className="mt-1 text-[15px] font-medium text-slate-900 dark:text-white">{m.value}</dd>
              </div>
            ))}
          </dl>

          {c.links.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-3">
              {c.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className={btnSecondary}>
                    <LinkIcon kind={l.kind} /> {l.label} <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </header>

        <Figure image={c.cover} eager />

        <div className="mt-12">
          {c.verticals ? (
            <>
              <Block title="The product">
                <p>{c.problem}</p>
              </Block>
              <Block title="Industries">
                <p>One CRM core, with an individual dashboard for each industry.</p>
                <ItemGrid items={c.verticals} />
              </Block>
            </>
          ) : (
            <Block title="Problem">
              <p>{c.problem}</p>
            </Block>
          )}

          <Block title="Users">
            <ul className="space-y-3">
              {c.audience.map((a) => (
                <li key={a.name}>
                  <span className="font-semibold text-slate-900 dark:text-white">{a.name}</span> — {a.need}
                </li>
              ))}
            </ul>
          </Block>

          <Block title="My role">
            <p>{c.myRole}</p>
          </Block>

          {c.features && (
            <Block title="What I designed">
              <ItemGrid items={c.features} />
            </Block>
          )}

          {c.apps && (
            <Block title="Four apps">
              <ItemGrid items={c.apps} />
            </Block>
          )}

          <Block title="Process">
            <ol className="space-y-4">
              {c.process.map((p, i) => (
                <li key={p.title} className="flex gap-4">
                  <span className="shrink-0 w-8 h-8 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-bold flex items-center justify-center" aria-hidden="true">
                    {i + 1}
                  </span>
                  <span>
                    <span className="font-semibold text-slate-900 dark:text-white">{p.title}. </span>
                    {p.text}
                  </span>
                </li>
              ))}
            </ol>
          </Block>

          <Block title="Key decisions">
            <ol className="space-y-5">
              {c.decisions.map((d) => (
                <li key={d.title}>
                  <h3 className="font-semibold text-slate-900 dark:text-white">{d.title}</h3>
                  <p className="mt-1">{d.reason}</p>
                </li>
              ))}
            </ol>
          </Block>

          {c.gallery.length > 0 && (
            <section className="py-10 border-t border-slate-200 dark:border-slate-800 space-y-10">
              <h2 className="text-2xl font-display font-bold text-slate-900 dark:text-white">Screens</h2>
              {c.gallery.map((g) => <Figure key={g.alt} image={g} />)}
            </section>
          )}

          {c.spotlight && (
            <section className="py-10 border-t border-slate-200 dark:border-slate-800">
              <Eyebrow>{c.spotlight.eyebrow}</Eyebrow>
              <h2 className="text-2xl md:text-3xl font-display font-bold text-slate-900 dark:text-white">{c.spotlight.title}</h2>
              <p className="mt-4 mb-8 text-lg text-slate-700 dark:text-slate-300 leading-relaxed max-w-3xl">{c.spotlight.text}</p>
              <div className="space-y-10">
                <Figure image={c.spotlight.image} />
                {c.spotlight.more?.map((g) => <Figure key={g.alt} image={g} />)}
              </div>
            </section>
          )}

          <Block title="Design system">
            <p>{c.system}</p>
          </Block>
          <Block title="Prototype & testing">
            <p>{c.testing}</p>
          </Block>
          <Block title="Outcome">
            <p className="font-medium text-slate-900 dark:text-white">{c.outcome}</p>
          </Block>
          <Block title="What I would improve">
            <p>{c.improve}</p>
          </Block>
        </div>

        <nav aria-label="More work" className="mt-6 pt-10 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row gap-4 justify-between">
          <Link to={{ pathname: '/', hash: `#${backHash}` }} className={btnSecondary}>
            <ArrowLeft className="w-4 h-4" aria-hidden="true" /> {backLabel}
          </Link>
          {next && next.slug !== c.slug && (
            <Link to={workPath(next)} className={btnSecondary}>
              Next: {next.title} <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          )}
        </nav>
      </article>
    </main>
  );
};
