import React, { useState } from 'react';
import { projects, siteConfig } from '../../config';
import type { Project } from '../../config';

const ProjectCard: React.FC<{ p: Project }> = ({ p }) => {
  const [imgError, setImgError] = useState(false);

  const imageClass =
    p.imageFit === 'contain'
      ? p.imagePosition === 'center'
        ? 'object-contain object-center px-8 py-6'
        : 'object-contain object-top p-4'
      : 'object-cover';

  return (
    <div
      className={`group relative bg-slate-900/40 rounded-[2.5rem] p-4 border border-white/5 ${p.border} transition-all duration-700 overflow-hidden backdrop-blur-xl`}
    >
      <div
        className={`absolute inset-0 bg-gradient-to-br ${p.color} to-transparent opacity-0 group-hover:opacity-[0.15] transition-opacity duration-700`}
      />

      <div className="aspect-[16/10] bg-slate-950 rounded-[1.8rem] relative overflow-hidden flex items-center justify-center border border-white/5 shadow-inner">
        {p.image && !imgError ? (
          <img
            src={p.image}
            alt={p.title}
            onError={() => setImgError(true)}
            className={`absolute inset-0 w-full h-full ${imageClass} opacity-90 group-hover:opacity-100 ${p.imageFit === 'contain' ? 'group-hover:scale-[1.02]' : 'group-hover:scale-105'} transition-all duration-700 z-10`}
          />
        ) : (
          <div className="relative z-10 text-center space-y-2 opacity-20 group-hover:opacity-40 transition-opacity duration-700">
            <div className={`w-12 h-12 mx-auto rounded-full bg-gradient-to-br ${p.color} to-transparent blur-sm mb-4`} />
            <p className="text-[10px] tracking-[0.5em] font-black text-white uppercase">Build_0{p.id}</p>
            <p className="text-[8px] font-mono text-slate-500 tracking-widest">{p.tag}</p>
          </div>
        )}

        <div className="absolute top-6 left-6 z-20 px-4 py-1.5 bg-slate-900/90 backdrop-blur-md rounded-full border border-white/10 text-[9px] font-black uppercase tracking-widest text-slate-200">
          {p.tag}
        </div>
      </div>

      <div className="flex justify-between items-end p-8 relative z-20">
        <div className="space-y-2 text-left">
          <h3 className="text-4xl font-black tracking-tighter group-hover:text-indigo-400 transition-colors">
            {p.title}
          </h3>
          <p className="text-slate-500 text-sm font-medium">{p.desc}</p>
        </div>
        {p.url ? (
          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${p.color} to-slate-900 text-white flex items-center justify-center font-black group-hover:rotate-12 group-hover:scale-110 transition-all duration-500 shadow-2xl`}
            aria-label={`Open ${p.title}`}
          >
            →
          </a>
        ) : (
          <div
            className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${p.color} to-slate-900 text-white flex items-center justify-center font-black opacity-40`}
            aria-hidden
          >
            →
          </div>
        )}
      </div>
    </div>
  );
};

const Portfolio: React.FC = () => {
  return (
    <section className="py-40 px-6 max-w-7xl mx-auto w-full" id="work">
      <div className="mb-24 flex items-end justify-between">
        <h2 className="text-5xl md:text-8xl font-black tracking-tighter">
          My <br />{' '}
          <span className="text-indigo-500 text-glow">{siteConfig.sections.work.title}</span>
        </h2>
        <div className="hidden md:block w-32 h-[1px] bg-slate-800 mb-6" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
        {projects.map((p) => (
          <ProjectCard key={p.id} p={p} />
        ))}
      </div>
    </section>
  );
};

export default React.memo(Portfolio);
