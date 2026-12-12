import React from 'react';
import './DriftText.css';

interface DriftTextProps {
  items: readonly string[];
}

/** Oversized outlined/solid words that slide sideways against each other as you scroll. */
const DriftText: React.FC<DriftTextProps> = ({ items }) => {
  const line = [...items, ...items, ...items].map((item, i) => (
    <span key={i} className="drift__word">
      {item}
      <i className="drift__dot" />
    </span>
  ));

  return (
    <div className="drift" aria-hidden>
      <div className="drift__row drift__row--outline" data-fx="drift" data-dir="-1">
        {line}
      </div>
      <div className="drift__row drift__row--solid" data-fx="drift" data-dir="1">
        {line}
      </div>
    </div>
  );
};

export default React.memo(DriftText);
