import React from 'react';
import './Marquee.css';

interface MarqueeProps {
  items: readonly string[];
  reverse?: boolean;
  className?: string;
}

const Marquee: React.FC<MarqueeProps> = ({ items, reverse = false, className = '' }) => (
  <div className={`marquee ${className}`} aria-hidden>
    <div className={`marquee__track ${reverse ? 'marquee__track--reverse' : ''}`}>
      {[0, 1].map((copy) => (
        <ul className="marquee__group" key={copy}>
          {items.map((item) => (
            <li className="marquee__item" key={`${copy}-${item}`}>
              <span>{item}</span>
              <i className="marquee__sep" />
            </li>
          ))}
        </ul>
      ))}
    </div>
  </div>
);

export default React.memo(Marquee);
