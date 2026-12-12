import React, { useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { siteConfig } from '../../config';

const PANELS = 6;

/** Intro: counter + name reveal, then shutter panels lift off the hero. */
const Preloader: React.FC = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useLayoutEffect(() => {
    const html = document.documentElement;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDone(true);
      return;
    }

    html.classList.add('intro-lock');
    const root = rootRef.current;
    if (!root) return;
    const num = root.querySelector<HTMLElement>('.pre-num');
    const counter = { v: 0 };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          html.classList.remove('intro-lock');
          setDone(true);
        },
      });
      tl.from('.pre-char', { yPercent: 115, duration: 1, ease: 'expo.out', stagger: 0.05 }, 0.1)
        .to(
          counter,
          {
            v: 100,
            duration: 1.9,
            ease: 'power2.inOut',
            onUpdate: () => {
              if (num) num.textContent = String(Math.round(counter.v)).padStart(3, '0');
            },
          },
          0
        )
        .to('.pre-bar', { scaleX: 1, duration: 1.9, ease: 'power2.inOut' }, 0)
        .to('.pre-content', { opacity: 0, y: -40, duration: 0.55, ease: 'power3.in' }, '+=0.15')
        .to(
          '.pre-panel',
          {
            yPercent: -101,
            duration: 1.1,
            ease: 'expo.inOut',
            stagger: { each: 0.07, from: 'edges' },
          },
          '<0.25'
        );
    }, root);

    return () => {
      ctx.revert();
      html.classList.remove('intro-lock');
    };
  }, []);

  if (done) return null;

  return (
    <div ref={rootRef} className="fixed inset-0 z-[300]" aria-hidden>
      <div className="absolute inset-0 flex">
        {Array.from({ length: PANELS }).map((_, i) => (
          <div key={i} className="pre-panel h-full flex-1 bg-[#050303]" />
        ))}
      </div>

      <div className="pre-content absolute inset-0 flex flex-col items-center justify-center gap-8">
        <div className="flex overflow-hidden text-[clamp(2.4rem,9vw,6.5rem)] font-black leading-none tracking-[-0.05em] text-white">
          {siteConfig.name.split('').map((char, i) => (
            <span key={i} className="pre-char inline-block">
              {char}
            </span>
          ))}
        </div>
        <div className="flex w-[min(320px,70vw)] flex-col gap-3">
          <div className="h-px w-full bg-white/10">
            <div className="pre-bar h-full origin-left scale-x-0 bg-gradient-to-r from-red-400 via-rose-400 to-orange-400" />
          </div>
          <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.34em] text-stone-500">
            <span>Booting</span>
            <span className="pre-num text-stone-300">000</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Preloader;
