import React, { useState, useEffect, useCallback } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Moon, Sun, Eye } from 'lucide-react';
import resumePdf from '../Assets/UI-UX-DESIGNER-ABHIJITH-AK.pdf';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.theme === 'dark') {
      document.documentElement.classList.add('dark');
      setIsDark(true);
    } else {
      document.documentElement.classList.remove('dark');
      setIsDark(false);
    }

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.theme = 'light';
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.theme = 'dark';
      setIsDark(true);
    }
  };

  const navLinks = [
    { name: 'Services', id: 'services' },
    { name: 'About', id: 'about' },
    { name: 'Works', id: 'work' },
    { name: 'Projects', id: 'professional-work' },
    { name: 'Contact', id: 'contact' },
  ];

  const scrollToSection = useCallback((id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 90; // Navbar height + padding offset
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      return true;
    }
    return false;
  }, []);

  // Handle section scrolling when arriving from inner pages
  useEffect(() => {
    if (location.pathname === '/') {
      const stateTarget = (location.state as { targetId?: string })?.targetId;
      const hashTarget = location.hash ? location.hash.replace('#', '') : null;
      const targetId = stateTarget || hashTarget;

      if (targetId) {
        // Multi-attempt scroll to ensure dynamic DOM content is ready
        const timer1 = setTimeout(() => scrollToSection(targetId), 50);
        const timer2 = setTimeout(() => scrollToSection(targetId), 200);
        const timer3 = setTimeout(() => scrollToSection(targetId), 450);

        return () => {
          clearTimeout(timer1);
          clearTimeout(timer2);
          clearTimeout(timer3);
        };
      }
    }
  }, [location, scrollToSection]);

  const handleNavClick = (id: string) => {
    setIsOpen(false);
    if (location.pathname === '/') {
      scrollToSection(id);
    } else {
      navigate('/', { state: { targetId: id } });
    }
  };

  const handleLogoClick = () => {
    setIsOpen(false);
    if (location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav
        className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 w-[95%] max-w-6xl rounded-full px-6 py-4 flex justify-between items-center ${isScrolled
          ? 'bg-white/80 dark:bg-dark-950/80 backdrop-blur-lg border border-slate-200 dark:border-slate-800 shadow-xl'
          : 'bg-transparent backdrop-blur-sm border border-transparent'
          }`}
      >
        {/* Logo */}
        <Link
          to="/"
          onClick={handleLogoClick}
          className="flex items-center gap-2 text-xl font-display font-bold text-slate-900 dark:text-white"
        >
          <div className="w-8 h-8 bg-slate-900 dark:bg-white rounded-full flex items-center justify-center">
            <span className="font-bold text-white dark:text-slate-900 text-xs">AJ</span>
          </div>
          Abhijith
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center space-x-6 bg-slate-100 dark:bg-slate-900/50 px-8 py-2 rounded-full backdrop-blur-md">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleNavClick(link.id)}
              className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
            >
              {link.name}
            </button>
          ))}
        </div>

        {/* Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors text-slate-900 dark:text-white cursor-pointer"
            aria-label="Toggle Theme"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a
            href={resumePdf}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-bold hover:opacity-90 transition-opacity"
          >
            <Eye size={16} />
            View Resume
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white cursor-pointer"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white cursor-pointer"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-40 bg-white/95 dark:bg-dark-950/95 backdrop-blur-xl pt-32 px-6 lg:hidden overflow-y-auto">
          <div className="flex flex-col gap-6 text-center pb-12">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.id)}
                className="text-3xl font-display font-bold text-slate-900 dark:text-white cursor-pointer"
              >
                {link.name}
              </button>
            ))}
            <a
              href={resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 mx-auto inline-flex items-center gap-2 px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-full font-bold text-lg"
            >
              <Eye size={20} />
              View Resume
            </a>
          </div>
        </div>
      )}
    </>
  );
};