import React from 'react';
import MagicBento from '../effects/MagicBento';
import Reveal from '../effects/Reveal';
import KnowledgeCardContent from '../knowledge/KnowledgeCardContent';
import { knowledgeCards, knowledgeStats, siteConfig } from '../../config';
import type { RichBentoCard } from '../../config';

const Knowledge: React.FC = () => {
  const { knowledge } = siteConfig.sections;

  return (
    <section className="relative w-full max-w-7xl px-6 py-28 md:py-36" id="knowledge">
      <span className="ghost-num right-0 top-16" data-speed="0.8" aria-hidden>
        02
      </span>
      <Reveal>
        <div className="mb-14 flex flex-col gap-10 md:mb-20 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-5">
            <span className="section-eyebrow">{knowledge.eyebrow}</span>
            <h2 className="section-title" data-fx="title">
              My <span className="text-gradient">{knowledge.title}</span>
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-stone-400 md:text-lg">
              {knowledge.description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-10 gap-y-6 sm:flex sm:gap-8 lg:gap-12">
            {knowledgeStats.map((stat) => (
              <div key={stat.label} className="lg:text-right">
                <div data-fx="stat" className="bg-gradient-to-r from-red-300 to-rose-300 bg-clip-text text-3xl font-black tracking-[-0.04em] text-transparent md:text-5xl">
                  {stat.value}
                </div>
                <div className="mt-1.5 font-mono text-[9px] font-medium uppercase tracking-[0.28em] text-stone-500">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <div data-fx="bento">
        <div className="flex w-full justify-center">
          <MagicBento
            cards={knowledgeCards}
            renderCardContent={(card, index) => (
              <KnowledgeCardContent card={card as RichBentoCard} index={index} />
            )}
            textAutoHide={false}
            enableStars={true}
            enableSpotlight={true}
            enableBorderGlow={true}
            enableTilt={true}
            enableMagnetism={true}
            clickEffect={true}
            spotlightRadius={300}
            particleCount={12}
            glowColor={siteConfig.theme.bentoGlowColor}
          />
        </div>
      </div>
    </section>
  );
};

export default React.memo(Knowledge);
