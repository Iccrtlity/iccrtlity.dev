import React, { useEffect, useRef } from 'react';
import './AuroraField.css';

const AuroraField: React.FC = () => {
  const fieldRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const field = fieldRef.current;
    if (!field) return;

    const glow = field.querySelector<HTMLElement>('.aurora-cursor');
    if (!glow) return;

    let frame = 0;
    let tx = window.innerWidth / 2;
    let ty = window.innerHeight * 0.22;
    let x = tx;
    let y = ty;

    const tick = () => {
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      glow.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      frame = Math.abs(tx - x) + Math.abs(ty - y) > 0.5 ? window.requestAnimationFrame(tick) : 0;
    };

    const handlePointerMove = (event: MouseEvent) => {
      tx = event.clientX;
      ty = event.clientY;
      if (!frame) frame = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handlePointerMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handlePointerMove);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={fieldRef} className="aurora-field" aria-hidden>
      <div className="aurora-blob aurora-blob--indigo" />
      <div className="aurora-blob aurora-blob--violet" />
      <div className="aurora-blob aurora-blob--pink" />
      <div className="aurora-grid" />
      <div className="aurora-cursor" />
      <div className="aurora-vignette" />
    </div>
  );
};

export default React.memo(AuroraField);
