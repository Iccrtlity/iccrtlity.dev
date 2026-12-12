import React from 'react';
import GlobeField from '../effects/GlobeField';
import Magnet from '../effects/Magnet';
import Marquee from '../effects/Marquee';
import { projects, siteConfig } from '../../config';
import './Hero.css';

const Hero: React.FC = () => {
  const { hero } = siteConfig;

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] w-full flex-col overflow-hidden pt-24 md:pt-28"
    >
      <GlobeField />
      <div className="hero-halo" aria-hidden />
      <div className="hero-texture" aria-hidden />
      <div className="hero-beam" aria-hidden />

      <div className="relative z-10 hero-content flex w-full flex-1 flex-col items-center justify-center px-6 pb-10 text-center">
        <div className="hero-fade" style={{ animationDelay: '0.05s' }}>
          <span className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] py-2 pl-3 pr-4">
            <span className="hero-live-dot" aria-hidden />
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-stone-300">
              {hero.badge}
            </span>
          </span>
        </div>

        <h1 className="hero-title mt-6 text-[clamp(3.1rem,9.6vw,8.25rem)] font-black uppercase leading-[0.8] tracking-[-0.055em] md:mt-8">
          <span className="hero-mask">
            <span
              className="hero-word hero-word--solid"
              style={{ '--delay': '0.14s' } as React.CSSProperties}
            >
              {hero.headline[0]}
            </span>
          </span>
          <span className="hero-mask">
            <span
              className="hero-word hero-word--gradient"
              style={{ '--delay': '0.26s' } as React.CSSProperties}
            >
              {hero.headline[1]}
            </span>
          </span>
          <span className="hero-mask">
            <span
              className="hero-word hero-word--serif"
              style={{ '--delay': '0.4s' } as React.CSSProperties}
            >
              {hero.accentLine}
            </span>
          </span>
        </h1>

        <p
          className="hero-fade mt-5 max-w-xl text-[15px] leading-relaxed text-stone-300/80 [text-wrap:balance] md:mt-7 md:text-lg"
          style={{ animationDelay: '0.62s' }}
        >
          {hero.description.lead}{' '}
          <span className="text-white">{hero.description.highlight}</span> {hero.description.middle}
        </p>

        <div
          className="hero-fade mt-7 flex flex-col items-center gap-3 sm:flex-row sm:gap-4 md:mt-8"
          style={{ animationDelay: '0.74s' }}
        >
          <Magnet padding={120} sensitivity={0.22}>
            <button type="button" onClick={() => scrollTo(hero.ctaTarget)} className="btn-primary">
              <span>{hero.ctaLabel}</span>
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden>
                <path
                  d="M5 12h13M12 5l7 7-7 7"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </Magnet>

          <Magnet padding={90} sensitivity={0.16}>
            <button type="button" onClick={() => scrollTo(hero.secondaryTarget)} className="btn-ghost">
              {hero.secondaryLabel}
            </button>
          </Magnet>
        </div>

        <div
          className="hero-fade mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 md:mt-10"
          style={{ animationDelay: '0.88s' }}
        >
          <span className="font-mono text-[9px] uppercase tracking-[0.32em] text-stone-600">
            {hero.railLabel}
          </span>
          <span className="hidden h-3 w-px bg-white/10 sm:block" />
          {projects.map((project, index) => {
            const content = (
              <>
                <span className="text-red-400/50 transition-colors group-hover:text-red-300">
                  0{index + 1}
                </span>
                <span>{project.title}</span>
              </>
            );

            return project.url ? (
              <a
                key={project.id}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-stone-500 transition-colors hover:text-white"
              >
                {content}
              </a>
            ) : (
              <span
                key={project.id}
                className="group inline-flex items-center gap-2 font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-stone-500"
              >
                {content}
              </span>
            );
          })}
        </div>
      </div>

      <div className="relative z-10 flex w-full flex-col items-center">
        <button
          type="button"
          onClick={() => scrollTo(hero.ctaTarget)}
          className="hero-scroll group mb-5 md:mb-6"
          aria-label="Scroll to work"
        >
          <span>Scroll</span>
          <i aria-hidden />
        </button>
        <Marquee items={siteConfig.marquee} />
      </div>
    </section>
  );
};

export default React.memo(Hero);
