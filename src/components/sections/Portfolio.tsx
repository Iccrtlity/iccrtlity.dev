import React, { useRef, useState } from 'react';
import Reveal from '../effects/Reveal';
import { projects, siteConfig } from '../../config';
import type { Project } from '../../config';
import './Portfolio.css';

interface ProjectCardProps {
  project: Project;
  index: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const [imgError, setImgError] = useState(false);
  const cardRef = useRef<HTMLElement>(null);

  const onMove = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse') return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    el.style.setProperty('--mx', `${px * 100}%`);
    el.style.setProperty('--my', `${py * 100}%`);
    el.style.setProperty('--ry', `${(px - 0.5) * 10}deg`);
    el.style.setProperty('--rx', `${(0.5 - py) * 8}deg`);
    el.dataset.active = 'true';
  };

  const onLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.dataset.active = 'false';
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };

  const imageClass =
    project.imageFit === 'contain'
      ? project.imagePosition === 'center'
        ? 'object-contain object-center px-8 py-6'
        : 'object-contain object-top p-4'
      : 'object-cover';

  const arrow = (
    <span
      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/10 bg-gradient-to-br ${project.color} to-stone-900 text-sm font-black text-white transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 md:h-14 md:w-14`}
      aria-hidden
    >
      ↗
    </span>
  );

  return (
    <article
      ref={cardRef}
      data-cursor="Open"
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="tilt-card group relative rounded-[2rem] border border-white/[0.06] bg-white/[0.02] p-2.5 hover:border-white/[0.14] hover:shadow-[0_50px_90px_-50px_rgba(220, 38, 38,0.9)] md:p-3"
    >
      <div className="tilt-card__spot" aria-hidden />
      <div className="tilt-card__rim" aria-hidden />
      <div
        className={`pointer-events-none absolute inset-0 rounded-[inherit] bg-gradient-to-br ${project.color} to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-[0.14]`}
        aria-hidden
      />

      <div className="tilt-card__media relative aspect-[16/10] w-full overflow-hidden rounded-[1.4rem] border border-white/[0.06] bg-[#080404]">
        {project.image && !imgError ? (
          <img
            src={project.image}
            alt={project.title}
            onError={() => setImgError(true)}
            loading="lazy"
            className={`absolute inset-0 h-full w-full ${imageClass} opacity-90 transition-all duration-[900ms] ease-out group-hover:opacity-100 ${
              project.imageFit === 'contain' ? 'group-hover:scale-[1.03]' : 'group-hover:scale-105'
            }`}
          />
        ) : (
          <div className="relative flex h-full w-full flex-col items-center justify-center gap-3 text-stone-500">
            <div className={`h-10 w-10 rounded-full bg-gradient-to-br ${project.color} to-transparent opacity-60 blur-sm`} />
            <p className="font-mono text-[10px] uppercase tracking-[0.4em]">Build_0{project.id}</p>
          </div>
        )}

        <span className="absolute left-4 top-4 z-20 rounded-full border border-white/10 bg-black/70 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.28em] text-stone-300">
          0{index + 1}
        </span>

        <span className="absolute right-4 top-4 z-20 rounded-full border border-white/10 bg-black/70 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.24em] text-stone-300">
          {project.tag}
        </span>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/50 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
      </div>

      <div className="tilt-card__body relative flex items-end justify-between gap-5 px-4 pb-4 pt-6 md:px-6 md:pb-5">
        <div className="min-w-0 space-y-2 text-left">
          <h3 className="text-2xl font-black tracking-[-0.035em] text-stone-100 transition-colors duration-300 group-hover:text-white md:text-3xl">
            {project.title}
          </h3>
          <p className="max-w-md text-[13px] leading-relaxed text-stone-500 md:text-sm">
            {project.desc}
          </p>
        </div>

        {project.url ? (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0"
            aria-label={`Open ${project.title}`}
          >
            {arrow}
          </a>
        ) : (
          arrow
        )}
      </div>
    </article>
  );
};

const Portfolio: React.FC = () => {
  const { work } = siteConfig.sections;

  return (
    <section className="relative w-full" id="work">
      <div className="work-pin flex w-full flex-col justify-center py-28 md:py-36 lg:h-screen lg:py-0 lg:pt-28">
        <div className="mx-auto w-full max-w-7xl px-6">
          <Reveal>
            <div className="mb-12 flex flex-col gap-8 md:mb-16 md:flex-row md:items-end md:justify-between lg:mb-10">
              <div className="space-y-5">
                <span className="section-eyebrow">{work.eyebrow}</span>
                <h2 className="section-title" data-fx="title">
                  My <span className="text-gradient">{work.title}</span>
                </h2>
              </div>

              <div className="max-w-xs space-y-3 md:text-right">
                <p className="text-sm leading-relaxed text-stone-500">{work.blurb}</p>
                <span className="block font-mono text-[10px] uppercase tracking-[0.3em] text-stone-600">
                  {String(projects.length).padStart(2, '0')} builds / live
                </span>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="w-full overflow-hidden lg:overflow-visible">
          <div className="work-track mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 md:grid-cols-2 md:gap-8 lg:mx-0 lg:flex lg:w-max lg:max-w-none lg:gap-10 lg:px-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))]">
            {projects.map((project, index) => (
              <div
                key={project.id}
                data-fx="card"
                className="lg:w-[min(38vw,600px)] lg:shrink-0"
              >
                <ProjectCard project={project} index={index} />
              </div>
            ))}
          </div>

          <div className="mx-auto mt-8 hidden w-full max-w-7xl items-center gap-5 px-6 lg:flex">
            <span className="work-count font-mono text-[10px] uppercase tracking-[0.3em] text-stone-500">
              01 / {String(projects.length).padStart(2, '0')}
            </span>
            <div className="h-px flex-1 bg-white/10">
              <div className="work-progress h-full origin-left scale-x-0 bg-gradient-to-r from-red-400 via-rose-400 to-orange-400" />
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-stone-600">
              Scroll →
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default React.memo(Portfolio);
