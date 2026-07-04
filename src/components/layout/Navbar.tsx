import React, { useEffect, useState } from 'react';
import { navCta, navLinks, siteConfig } from '../../config';
import './Navbar.css';

const Navbar: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('work');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: [0.15, 0.35, 0.55] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="fixed top-5 left-1/2 z-50 w-full max-w-5xl -translate-x-1/2 px-5 pointer-events-none md:top-7">
      <div
        className={`navbar-shell pointer-events-auto transition-all duration-500 ${
          scrolled
            ? 'bg-slate-950/80 shadow-[0_24px_80px_rgba(0,0,0,0.45)]'
            : 'bg-slate-900/55 shadow-[0_18px_60px_rgba(0,0,0,0.35)]'
        } backdrop-blur-3xl`}
      >
        <div className="navbar-glow" aria-hidden />
        <div className="relative flex items-center justify-between gap-4 px-4 py-3.5 md:gap-6 md:px-7 md:py-4">
          <a href="#" className="group flex min-w-0 items-center gap-3.5 md:gap-4" aria-label="Home">
            <div className="relative shrink-0">
              <div
                className="absolute -inset-1 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-40 blur-md transition-opacity duration-300 group-hover:opacity-80"
                aria-hidden
              />
              <img
                src={siteConfig.avatarUrl}
                alt={siteConfig.name}
                className="relative h-11 w-11 rounded-full object-cover ring-2 ring-white/15 transition-all duration-300 group-hover:ring-indigo-400/60 md:h-12 md:w-12"
              />
            </div>

            <div className="hidden min-w-0 flex-col sm:flex">
              <span className="truncate text-sm font-black tracking-tight text-white md:text-base">
                {siteConfig.name}
              </span>
              <span className="text-[9px] font-bold uppercase tracking-[0.35em] text-indigo-400/90">
                {siteConfig.tagline}
              </span>
            </div>
          </a>

          <div className="flex items-center gap-1.5 md:gap-2">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              const isContact = link.id === 'contact';

              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`navbar-link navbar-link--${link.tone} rounded-full px-3 py-2 text-[10px] font-black uppercase tracking-[0.28em] transition-colors md:px-4 md:py-2.5 md:text-[11px] md:tracking-[0.32em] ${
                    isContact ? 'md:hidden' : ''
                  } ${
                    isActive
                      ? 'navbar-link--active bg-white/8 text-white shadow-[0_0_24px_rgba(99,102,241,0.12)]'
                      : 'text-slate-400 hover:bg-white/5 hover:text-slate-100'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}

            <a
              href={navCta.href}
              className="ml-1 hidden items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 px-4 py-2.5 text-[10px] font-black uppercase tracking-[0.28em] text-white shadow-[0_10px_30px_rgba(79,70,229,0.35)] transition-all hover:from-indigo-500 hover:to-purple-500 hover:shadow-[0_12px_36px_rgba(79,70,229,0.45)] md:ml-2 md:inline-flex md:px-5 md:text-[11px]"
            >
              {navCta.label}
              <span aria-hidden>→</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default React.memo(Navbar);
