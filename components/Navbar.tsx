import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { PROFILE } from '../content/site';
import { ResumeButton } from './ui';

const NAV = [
  { name: 'Work', id: 'work' },
  { name: 'About', id: 'about' },
  { name: 'Process', id: 'process' },
  { name: 'Experience', id: 'experience' },
  { name: 'Contact', id: 'contact' },
];

const readTheme = () => {
  try {
    return localStorage.getItem('site-theme') === 'dark';
  } catch {
    return false;
  }
};

export const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(readTheme);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    document.querySelector('meta[name="color-scheme"]')?.setAttribute('content', isDark ? 'dark' : 'only light');
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', isDark ? '#020617' : '#ffffff');
    try {
      localStorage.setItem('site-theme', isDark ? 'dark' : 'light');
    } catch {
      /* storage unavailable */
    }
  }, [isDark]);

  // Close the mobile menu on Escape and on route change.
  useEffect(() => setOpen(false), [location.pathname, location.hash]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const goTo = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setOpen(false);
    navigate({ pathname: '/', hash: `#${id}` });
  };

  const themeLabel = isDark ? 'Switch to light theme' : 'Switch to dark theme';

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-3 pt-3 md:pt-4">
      <nav
        aria-label="Main"
        className={`mx-auto max-w-6xl rounded-full px-4 md:px-6 h-16 flex items-center justify-between transition-colors duration-300 border ${
          scrolled || open
            ? 'bg-white/90 dark:bg-dark-950/90 backdrop-blur-lg border-slate-200 dark:border-slate-800 shadow-lg'
            : 'bg-white/60 dark:bg-dark-950/60 backdrop-blur-sm border-transparent'
        }`}
      >
        <Link
          to="/"
          onClick={() => location.pathname === '/' && !location.hash && window.scrollTo({ top: 0 })}
          className="flex items-center gap-2 font-display font-bold text-lg text-slate-900 dark:text-white min-h-[44px]"
          aria-label={`${PROFILE.name} — home`}
        >
          <span className="w-9 h-9 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs flex items-center justify-center" aria-hidden="true">
            AK
          </span>
          <span>Abhijith AK</span>
        </Link>

        <ul className="hidden lg:flex items-center gap-1">
          {NAV.map((l) => (
            <li key={l.id}>
              <a
                href={`/#${l.id}`}
                onClick={(e) => goTo(e, l.id)}
                className="px-4 py-2.5 rounded-full text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-slate-900 hover:bg-slate-100 dark:hover:text-white dark:hover:bg-slate-800 transition-colors"
              >
                {l.name}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsDark((d) => !d)}
            className="w-11 h-11 rounded-full flex items-center justify-center bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            aria-label={themeLabel}
            title={themeLabel}
          >
            {isDark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>
          <ResumeButton
            source="nav"
            label="Resume"
            newTab
            className="hidden sm:inline-flex px-5 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-semibold hover:bg-slate-700 dark:hover:bg-slate-200 transition-colors"
          />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="lg:hidden w-11 h-11 rounded-full flex items-center justify-center bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="lg:hidden mx-auto max-w-6xl mt-2 rounded-3xl bg-white dark:bg-dark-950 border border-slate-200 dark:border-slate-800 shadow-xl p-4"
        >
          <ul className="flex flex-col">
            {NAV.map((l) => (
              <li key={l.id}>
                <a
                  href={`/#${l.id}`}
                  onClick={(e) => goTo(e, l.id)}
                  className="block px-4 py-3 rounded-xl text-lg font-display font-semibold text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  {l.name}
                </a>
              </li>
            ))}
          </ul>
          <ResumeButton
            source="mobile-menu"
            label="View resume"
            newTab
            className="mt-3 w-full px-6 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold"
          />
        </div>
      )}
    </header>
  );
};
