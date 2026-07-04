import React from 'react';
import { KnowledgeGraphic } from './KnowledgeGraphics';
import type { RichBentoCard } from '../../config';

interface KnowledgeCardContentProps {
  card: RichBentoCard;
  index: number;
}

const KnowledgeCardContent: React.FC<KnowledgeCardContentProps> = ({ card, index }) => {
  const isFeatured = index === 2 || index === 3;

  return (
    <>
      <div className="magic-bento-card__bg" style={{ background: card.gradient }} aria-hidden />
      <div className="magic-bento-card__grid-lines" aria-hidden />

      <KnowledgeGraphic id={card.graphicId} accent={card.accent} large={isFeatured} />

      <div className="magic-bento-card__header">
        <div className="magic-bento-card__label">{card.label}</div>
        <span className="magic-bento-card__badge" style={{ borderColor: `${card.accent}40`, color: card.accent }}>
          {card.proficiency}%
        </span>
      </div>

      <div className="magic-bento-card__content">
        <h2 className="magic-bento-card__title">{card.title}</h2>
        <p className="magic-bento-card__description">{card.description}</p>

        {isFeatured && card.detail && (
          <p className="magic-bento-card__detail">{card.detail}</p>
        )}

        <div className="magic-bento-card__meter" aria-hidden>
          <div
            className="magic-bento-card__meter-fill"
            style={{ width: `${card.proficiency}%`, background: `linear-gradient(90deg, ${card.accent}, ${card.accent}88)` }}
          />
        </div>

        <div className="magic-bento-card__tags">
          {card.tags.map((tag) => (
            <span key={tag} className="magic-bento-card__tag" style={{ borderColor: `${card.accent}30` }}>
              {tag}
            </span>
          ))}
        </div>

        {isFeatured && card.stats && (
          <div className="magic-bento-card__stats">
            {card.stats.map((stat) => (
              <div key={stat.label} className="magic-bento-card__stat">
                <span className="magic-bento-card__stat-value" style={{ color: card.accent }}>
                  {stat.value}
                </span>
                <span className="magic-bento-card__stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default KnowledgeCardContent;
