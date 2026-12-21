import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import {
  PROFILE, PROOF, SERVICES, PROCESS, SKILLS, EXPERIENCE, EARLIER_EXPERIENCE, EDUCATION, TESTIMONIALS,
} from '../content/site';
import { BILLERQ, PROFESSIONAL_WORK, CONCEPTS, workPath } from '../content/work';
import { usePageMeta } from '../components/Seo';
import { Eyebrow, SectionHeading, StatusBadge, Tag, Picture, WorkCard, ResumeButton, btnPrimary, btnSecondary } from '../components/ui';
import aboutImage from '../Assets/work-image.webp';

const Hero: React.FC = () => (
  <section className="px-4 md:px-8 pt-28 md:pt-36 pb-12 md:pb-16" aria-labelledby="hero-title">
    <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
      <div className="lg:col-span-7">
        <p className="text-sm md:text-base font-semibold text-slate-600 dark:text-slate-400 mb-5">
          Abhijith AK • UI/UX Designer • Kozhikode, Kerala
        </p>
        <h1
          id="hero-title"
          className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-slate-900 dark:text-white leading-[1.08] tracking-tight"
        >
          I design CRM, dashboards and mobile products people can actually use.
        </h1>
        <p className="mt-6 text-lg md:text-xl text-slate-700 dark:text-slate-300 leading-relaxed max-w-2xl">
          UI/UX designer with 3+ years of experience. As the sole designer at Quadleo, I have completed multiple shipped
          products — healthcare HR, waste management, used-vehicle and service platforms. My largest is{' '}
          <strong className="font-semibold text-slate-900 dark:text-white">BillerQ CRM</strong>, used by 100+ users
          across web and four live mobile apps. I also build working prototypes and front end, so what I design is what
          ships.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#work" className={btnPrimary}>
            View my work <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
          <ResumeButton source="hero" className={btnSecondary} />
          <a href="#contact" className={btnSecondary}>
            <MessageCircle className="w-4 h-4" aria-hidden="true" /> Let&rsquo;s talk
          </a>
        </div>
        <p className="mt-6 flex items-start gap-2 text-[15px] text-slate-700 dark:text-slate-300 max-w-2xl">
          <span className="mt-1.5 w-2 h-2 shrink-0 rounded-full bg-emerald-500" aria-hidden="true" />
          {PROFILE.availability}
        </p>
      </div>
      <div className="lg:col-span-5">
        <img
          src={PROFILE.portrait}
          alt="Portrait of Abhijith AK, UI/UX designer"
          width={896}
          height={1310}
          fetchPriority="high"
          className="w-full max-w-[220px] sm:max-w-xs lg:max-w-sm mx-auto lg:ml-auto rounded-[2rem] shadow-xl object-cover aspect-[4/5]"
        />
      </div>
    </div>
  </section>
);

const ProofStrip: React.FC = () => (
  <section aria-label="Proof" className="px-4 md:px-8 pb-16 md:pb-24">
    <ul className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-px rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-200 dark:bg-slate-800">
      {PROOF.map((p, i) => (
        <li key={p.value} className={`bg-white dark:bg-slate-900 p-5 md:p-6 ${i === PROOF.length - 1 ? 'col-span-2 md:col-span-1' : ''}`}>
          <p className="text-xl md:text-2xl font-display font-bold text-slate-900 dark:text-white">{p.value}</p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{p.label}</p>
        </li>
      ))}
    </ul>
  </section>
);

const FeaturedBillerQ: React.FC = () => {
  const c = BILLERQ;
  return (
    <article className="rounded-[2rem] border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 overflow-hidden" aria-labelledby="featured-title">
      <div className="grid lg:grid-cols-2">
        <div className="bg-slate-100 dark:bg-slate-800">
          <Picture image={c.cover} className="w-full h-full object-cover" sizes="(min-width: 1024px) 50vw, 100vw" />
        </div>
        <div className="p-6 md:p-10">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-900 text-white dark:bg-white dark:text-slate-900">Featured</span>
            <StatusBadge status={c.status} />
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">{c.year}</span>
          </div>
          <h3 id="featured-title" className="text-3xl md:text-4xl font-display font-bold text-slate-900 dark:text-white">
            BillerQ CRM — one product, many industries
          </h3>
          <p className="mt-4 text-slate-700 dark:text-slate-300 leading-relaxed">{c.summary}</p>
          <p className="mt-2 text-slate-700 dark:text-slate-300 leading-relaxed">{c.contribution}</p>

          <h4 className="mt-6 text-sm font-semibold text-slate-900 dark:text-white">Industries</h4>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {c.verticals!.map((v) => <li key={v.name}><Tag>{v.name}</Tag></li>)}
          </ul>
          <h4 className="mt-5 text-sm font-semibold text-slate-900 dark:text-white">What I designed</h4>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {c.features!.map((f) => <li key={f.name}><Tag>{f.name}</Tag></li>)}
          </ul>
          <h4 className="mt-5 text-sm font-semibold text-slate-900 dark:text-white">Four live apps</h4>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {c.apps!.map((a) => <li key={a.name}><Tag>{a.name}</Tag></li>)}
          </ul>

          <p className="mt-6 font-semibold text-slate-900 dark:text-white">{c.result}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to={workPath(c)} className={btnPrimary}>
              Read the BillerQ case study <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <a href="https://billerq.com" target="_blank" rel="noopener noreferrer" className={btnSecondary}>
              billerq.com <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
};

const Work: React.FC = () => (
  <section id="work" className="px-4 md:px-8 py-16 md:py-24 border-t border-slate-200 dark:border-slate-800">
    <div className="max-w-6xl mx-auto">
      <SectionHeading
        eyebrow="Work"
        title="Shipped products"
        intro="Real products I designed as the sole designer at Quadleo and for clients — the largest first."
      />
      <FeaturedBillerQ />
      <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PROFESSIONAL_WORK.filter((w) => w.slug !== BILLERQ.slug).map((w) => <WorkCard key={w.slug} item={w} />)}
      </div>
    </div>
  </section>
);

const Concepts: React.FC = () => (
  <section id="concepts" className="px-4 md:px-8 py-16 md:py-24 bg-slate-50 dark:bg-slate-900/40">
    <div className="max-w-6xl mx-auto">
      <SectionHeading
        eyebrow="Concept projects"
        title="Self-initiated concepts"
        intro="Not client work. Projects I designed on my own to explore e-commerce, logistics and learning products."
      />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CONCEPTS.map((w) => <WorkCard key={w.slug} item={w} />)}
      </div>
      <div className="mt-10">
        <Link to="/work" className={btnSecondary}>
          See all work <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  </section>
);

const About: React.FC = () => (
  <section id="about" className="px-4 md:px-8 py-16 md:py-24">
    <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
      <div>
        <Eyebrow>About</Eyebrow>
        <h2 className="text-3xl md:text-5xl font-display font-bold text-slate-900 dark:text-white leading-tight">
          Designer who stays until it ships
        </h2>
        <div className="mt-6 space-y-4 text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
          <p>
            I am Abhijith AK, a UI/UX designer based in Kozhikode, Kerala, with 3+ years of experience designing web
            dashboards and mobile products.
          </p>
          <p>
            Since March 2024 I have been the sole UI/UX designer at Quadleo Techno Solutions, where I have completed
            multiple products: a healthcare recruitment platform, waste-management and used-vehicle platforms, company
            websites, and my largest project, BillerQ CRM — the company&rsquo;s multi-industry Service CRM with individual
            industry dashboards, quotation management, live staff tracking and project management across web and four
            live mobile apps.
          </p>
          <p>
            What makes my work different is that I do not stop at Figma. With an AI-assisted workflow, mainly Claude and
            Antigravity, I build working prototypes for mobile apps and front-end implementation for web dashboards in
            HTML, CSS, JavaScript, React and Tailwind.
          </p>
          <p>
            Before Quadleo I designed part-time as a freelancer (2022–2024). I am now looking for my next UI/UX role in
            South India.
          </p>
        </div>
      </div>
      <img
        src={aboutImage}
        alt="Abhijith AK working at his desk in the Quadleo office"
        width={2752}
        height={1536}
        loading="lazy"
        className="w-full rounded-[2rem] object-cover aspect-[4/3] lg:mt-14"
      />
    </div>
  </section>
);

const WhatIDo: React.FC = () => (
  <section id="what-i-do" className="px-4 md:px-8 py-16 md:py-24 border-t border-slate-200 dark:border-slate-800">
    <div className="max-w-6xl mx-auto">
      <SectionHeading eyebrow="What I do" title="Four things I do well" />
      <ul className="grid sm:grid-cols-2 gap-6">
        {SERVICES.map((s, i) => (
          <li key={s.title} className="rounded-3xl border border-slate-200 dark:border-slate-800 p-6 md:p-8">
            <p className="text-sm font-semibold text-slate-500 dark:text-slate-400" aria-hidden="true">0{i + 1}</p>
            <h3 className="mt-2 text-xl md:text-2xl font-display font-bold text-slate-900 dark:text-white">{s.title}</h3>
            <p className="mt-3 text-slate-700 dark:text-slate-300 leading-relaxed">{s.text}</p>
            <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">
              <span className="font-semibold text-slate-900 dark:text-white">Proof: </span>{s.proof}
            </p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

const Process: React.FC = () => (
  <section id="process" className="px-4 md:px-8 py-16 md:py-24 bg-slate-50 dark:bg-slate-900/40">
    <div className="max-w-6xl mx-auto">
      <SectionHeading eyebrow="Process" title="How I work" intro="The same five steps on every product, from a CRM dashboard to a website." />
      <ol className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {PROCESS.map((p, i) => (
          <li key={p.title} className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6">
            <p className="w-9 h-9 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-bold flex items-center justify-center" aria-hidden="true">
              {i + 1}
            </p>
            <h3 className="mt-4 text-lg font-display font-bold text-slate-900 dark:text-white">{p.title}</h3>
            <p className="mt-2 text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed">{p.text}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

const Skills: React.FC = () => {
  const groups = [
    { name: 'Design', items: SKILLS.design },
    { name: 'Tools', items: SKILLS.tools },
    { name: 'AI workflow', items: SKILLS.ai, note: 'For working prototypes and front end' },
    { name: 'Build', items: SKILLS.build },
  ];
  return (
    <section id="skills" className="px-4 md:px-8 py-16 md:py-24">
      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow="Skills & tools" title="What I use every week" />
        <dl className="grid sm:grid-cols-2 gap-x-10 gap-y-8">
          {groups.map((g) => (
            <div key={g.name}>
              <dt className="font-display font-bold text-lg text-slate-900 dark:text-white">
                {g.name}
                {g.note && <span className="ml-2 text-sm font-sans font-normal text-slate-600 dark:text-slate-400">— {g.note}</span>}
              </dt>
              <dd className="mt-3 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <span key={s} className="px-3 py-1.5 rounded-full border border-slate-300 dark:border-slate-700 text-sm text-slate-800 dark:text-slate-200">
                    {s}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

const ExperienceSection: React.FC = () => (
  <section id="experience" className="px-4 md:px-8 py-16 md:py-24 border-t border-slate-200 dark:border-slate-800">
    <div className="max-w-6xl mx-auto">
      <SectionHeading eyebrow="Experience" title="Where I have worked" />
      <ol className="space-y-6">
        {EXPERIENCE.map((e) => (
          <li key={e.role} className="rounded-3xl border border-slate-200 dark:border-slate-800 p-6 md:p-8 grid md:grid-cols-12 gap-4">
            <div className="md:col-span-4">
              <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">{e.period}</p>
              <h3 className="mt-1 text-xl md:text-2xl font-display font-bold text-slate-900 dark:text-white">{e.role}</h3>
              <p className="mt-1 text-slate-700 dark:text-slate-300">
                {e.company}{e.location ? `, ${e.location}` : ''}
              </p>
              {e.note && <p className="mt-3"><Tag>{e.note}</Tag></p>}
            </div>
            <ul className="md:col-span-8 space-y-2 text-slate-700 dark:text-slate-300 leading-relaxed list-disc pl-5 marker:text-slate-400">
              {e.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </li>
        ))}
      </ol>

      <div className="mt-10 grid md:grid-cols-2 gap-10">
        <div>
          <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">Earlier</h3>
          <ul className="mt-3 space-y-2 text-[15px] text-slate-700 dark:text-slate-300">
            {EARLIER_EXPERIENCE.map((e) => (
              <li key={e.company}>
                <span className="font-medium text-slate-900 dark:text-white">{e.role}</span> — {e.company}{' '}
                <span className="text-slate-600 dark:text-slate-400">({e.period})</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">Education</h3>
          <ul className="mt-3 space-y-2 text-[15px] text-slate-700 dark:text-slate-300">
            {EDUCATION.map((e) => (
              <li key={e.degree}>
                <span className="font-medium text-slate-900 dark:text-white">{e.degree}</span> — {e.institution}{' '}
                <span className="text-slate-600 dark:text-slate-400">({e.period})</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

const Testimonials: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const count = TESTIMONIALS.length;
  const go = (d: number) => setIndex((i) => (i + d + count) % count);

  useEffect(() => {
    if (paused || reduceMotion) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % count), 9000);
    return () => window.clearInterval(id);
  }, [paused, reduceMotion, count]);

  const t = TESTIMONIALS[index];
  return (
    <section
      id="testimonials"
      className="px-4 md:px-8 py-16 md:py-24 bg-slate-50 dark:bg-slate-900/40"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="What developers say about working with me"
    >
      <div className="max-w-4xl mx-auto">
        <SectionHeading eyebrow="Testimonials" title="What developers say" />
        <figure className="min-h-[280px]" aria-live="polite">
          <blockquote className="text-lg md:text-xl text-slate-800 dark:text-slate-200 leading-relaxed">
            &ldquo;{t.quote}&rdquo;
          </blockquote>
          <figcaption className="mt-8 flex items-center gap-4">
            <img src={t.image} alt="" width={56} height={56} className="w-14 h-14 rounded-full object-cover" />
            <div>
              <p className="font-bold text-slate-900 dark:text-white">{t.author}</p>
              <p className="text-sm text-slate-600 dark:text-slate-400">{t.role}, {t.company}</p>
            </div>
          </figcaption>
        </figure>
        <div className="mt-8 flex items-center gap-3">
          <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial" className="w-11 h-11 rounded-full border border-slate-300 dark:border-slate-700 flex items-center justify-center text-slate-900 dark:text-white hover:bg-white dark:hover:bg-slate-800">
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next testimonial" className="w-11 h-11 rounded-full border border-slate-300 dark:border-slate-700 flex items-center justify-center text-slate-900 dark:text-white hover:bg-white dark:hover:bg-slate-800">
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
          <p className="ml-2 text-sm text-slate-600 dark:text-slate-400" aria-live="off">
            {index + 1} of {count}
          </p>
        </div>
      </div>
    </section>
  );
};

export const Home: React.FC = () => {
  usePageMeta('/');
  return (
    <main id="main">
      <Hero />
      <ProofStrip />
      <Work />
      <Concepts />
      <About />
      <WhatIDo />
      <Process />
      <Skills />
      <ExperienceSection />
      <Testimonials />
    </main>
  );
};
