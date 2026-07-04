import React from 'react';
import Magnet from '../effects/Magnet';
import { siteConfig } from '../../config';

const Hero: React.FC = () => {
  const { hero } = siteConfig;

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 pt-32 text-center w-full">
      <div className="space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-1000">
        <span className="px-4 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-[9px] uppercase tracking-[0.4em] font-bold text-indigo-400">
          {hero.badge}
        </span>

        <h1 className="text-[12vw] md:text-[8rem] font-black tracking-tighter leading-[1.1] mb-8 pb-10">
          Hi, I'm <br />
          <span className="inline-block bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent hover:scale-105 transition-transform duration-500 px-2 py-4">
            {hero.headline}
          </span>
        </h1>

        <p className="text-xl md:text-3xl text-slate-400 max-w-2xl mx-auto font-medium leading-tight">
          {hero.description.lead}{' '}
          <span className="text-white">{hero.description.highlight}</span> {hero.description.middle}{' '}
          <span className="text-indigo-400">{hero.description.accent}</span>.
        </p>

        <div className="pt-16 flex justify-center gap-6">
          <Magnet>
            <button
              onClick={() =>
                document.getElementById(hero.ctaTarget)?.scrollIntoView({ behavior: 'smooth' })
              }
              className="px-10 py-5 bg-indigo-600 text-white rounded-full font-black text-xs uppercase tracking-widest hover:bg-indigo-500 shadow-[0_10px_40px_rgba(79,70,229,0.3)] transition-all"
            >
              {hero.ctaLabel}
            </button>
          </Magnet>
        </div>
      </div>
    </main>
  );
};

export default React.memo(Hero);
