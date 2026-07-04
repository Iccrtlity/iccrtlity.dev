import React from 'react';
import MagicBento from '../effects/MagicBento';
import KnowledgeCardContent from '../knowledge/KnowledgeCardContent';
import { knowledgeCards, knowledgeStats, siteConfig } from '../../config';
import type { RichBentoCard } from '../../config';

const Knowledge: React.FC = () => {
  return (
    <section className="py-40 px-6 max-w-7xl mx-auto w-full" id="knowledge">
      <div className="mb-16 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">
        <div className="space-y-6">
          <h2 className="text-5xl md:text-8xl font-black tracking-tighter">
            My <br />
            <span className="text-indigo-500 text-glow">{siteConfig.sections.knowledge.title}</span>
          </h2>
          <p className="text-slate-400 text-lg md:text-xl max-w-xl leading-relaxed font-medium">
            {siteConfig.sections.knowledge.description}
          </p>
        </div>

        <div className="flex gap-8 lg:gap-12">
          {knowledgeStats.map((stat) => (
            <div key={stat.label} className="text-center lg:text-right">
              <div className="text-4xl md:text-5xl font-black tracking-tighter bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className="text-[10px] uppercase tracking-[0.3em] font-black text-slate-500 mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center w-full">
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
    </section>
  );
};

export default React.memo(Knowledge);
