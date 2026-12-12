import React from 'react';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** kept for API compatibility; stagger is handled by the scroll batch */
  delay?: number;
}

/** Opt-in wrapper: animated by lib/scrollFx (blur + rise, batched stagger). */
const Reveal: React.FC<RevealProps> = ({ children, className = '' }) => (
  <div data-fx="up" className={className}>
    {children}
  </div>
);

export default React.memo(Reveal);
