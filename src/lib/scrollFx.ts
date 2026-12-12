import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

const root = document.documentElement;
const all = <T extends Element = HTMLElement>(sel: string) =>
  gsap.utils.toArray<T>(sel);

/**
 * One scroll choreography for the whole page. Elements opt in via data-fx:
 *   title | up | card | bento | stat | line | contact-line
 * Plus ScrollSmoother's data-speed / data-lag parallax.
 */
export function initScrollFx(): () => void {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) {
    root.classList.add('fx-ready');
    return () => undefined;
  }

  let killed = false;
  let cleanup = () => undefined as void;

  const run = () => {
    if (killed) return;

    const ctx = gsap.context(() => {
      root.classList.add('fx-smooth');
      const isTouch = window.matchMedia('(pointer: coarse)').matches;

      ScrollSmoother.create({
        wrapper: '#smooth-wrapper',
        content: '#smooth-content',
        smooth: isTouch ? 0 : 1.25,
        effects: !isTouch,
        smoothTouch: false,
      });

      /* ---------- HERO: words tear apart, content dissolves ---------- */
      const heroTl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });
      heroTl
        .to('.hero-title .hero-mask:nth-child(1)', { xPercent: -14, yPercent: -10 }, 0)
        .to('.hero-title .hero-mask:nth-child(2)', { xPercent: 14, scale: 1.08 }, 0)
        .to('.hero-title .hero-mask:nth-child(3)', { yPercent: 40, scale: 1.3, opacity: 0.1 }, 0)
        .to('.hero-content', { yPercent: -14, opacity: 0 }, 0.05)
        .to('.hero-scroll', { opacity: 0, yPercent: 120 }, 0);

      /* ---------- Section headings: masked line rise ---------- */
      all('[data-fx="title"]').forEach((el) => {
        const split = new SplitText(el, { type: 'lines', mask: 'lines', linesClass: 'fx-line' });
        gsap.from(split.lines, {
          yPercent: 120,
          skewY: 6,
          duration: 1.3,
          ease: 'expo.out',
          stagger: 0.12,
          scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none reverse' },
        });
      });

      /* ---------- Generic fade/blur/rise (batched = natural stagger) ---------- */
      gsap.set('[data-fx="up"]', { opacity: 0, y: 60 });
      ScrollTrigger.batch('[data-fx="up"]', {
        start: 'top 90%',
        onEnter: (els) =>
          gsap.to(els, {
            opacity: 1,
            y: 0,
            duration: 1.15,
            stagger: 0.12,
            ease: 'power3.out',
            overwrite: true,
          }),
      });

      /* ---------- Hairlines draw in ---------- */
      all('[data-fx="line"]').forEach((el) => {
        gsap.fromTo(
          el,
          { scaleX: 0, transformOrigin: '50% 50%' },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top 100%', end: 'top 70%', scrub: true },
          }
        );
      });

      /* ---------- Manifesto: pinned, words ignite one by one ---------- */
      all('[data-fx="manifesto"]').forEach((el) => {
        const split = new SplitText(el, { type: 'words', wordsClass: 'fx-word' });
        gsap.set(split.words, { opacity: 0.12 });
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: '#manifesto',
            start: 'top top',
            end: () => `+=${window.innerHeight * 1.4}`,
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            scrub: 0.6,
          },
        });
        tl.to(split.words, { opacity: 1, stagger: 0.12, ease: 'none' })
          .fromTo(el, { scale: 0.96 }, { scale: 1, ease: 'none', duration: split.words.length * 0.12 }, 0);
      });

      /* ---------- Drift text: opposing slides ---------- */
      all('[data-fx="drift"]').forEach((el) => {
        const dir = Number(el.getAttribute('data-dir') ?? 1);
        gsap.fromTo(
          el,
          { xPercent: dir < 0 ? 0 : -33 },
          {
            xPercent: dir < 0 ? -33 : 0,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
          }
        );
      });

      /* ---------- Work: desktop = pinned horizontal gallery, else 3D rise ---------- */
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        const track = document.querySelector<HTMLElement>('.work-track');
        const pin = document.querySelector<HTMLElement>('.work-pin');
        if (!track || !pin) return;
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
        const count = document.querySelector<HTMLElement>('.work-count');
        const total = all('[data-fx="card"]').length;

        const slide = gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: pin,
            start: 'top top',
            end: () => `+=${distance() * 1.1}`,
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (count) {
                const n = Math.min(total, Math.floor(self.progress * total) + 1);
                count.textContent = `${String(n).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
              }
            },
          },
        });

        gsap.to('.work-progress', {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: pin,
            start: 'top top',
            end: () => `+=${distance() * 1.1}`,
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        all('[data-fx="card"]').forEach((card, i) => {
          if (i === 0) return;
          gsap.fromTo(
            card,
            { scale: 0.88, rotateY: -16, opacity: 0.35, transformPerspective: 1400 },
            {
              scale: 1,
              rotateY: 0,
              opacity: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                containerAnimation: slide,
                start: 'left 98%',
                end: 'left 55%',
                scrub: true,
              },
            }
          );
        });
      });

      mm.add('(max-width: 1023px)', () => {
        all('[data-fx="card"]').forEach((card, i) => {
          gsap.fromTo(
            card,
            {
              y: 140,
              rotateX: 18,
              rotateZ: i % 2 ? 2 : -2,
              scale: 0.88,
              opacity: 0,
              transformPerspective: 1200,
              transformOrigin: '50% 100%',
            },
            {
              y: 0,
              rotateX: 0,
              rotateZ: 0,
              scale: 1,
              opacity: 1,
              ease: 'power2.out',
              scrollTrigger: { trigger: card, start: 'top 105%', end: 'top 60%', scrub: 0.9 },
            }
          );
        });
      });

      /* ---------- Bento grid ---------- */
      all('[data-fx="bento"]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 150, rotateX: 14, scale: 0.9, opacity: 0, transformPerspective: 1400, transformOrigin: '50% 100%' },
          {
            y: 0,
            rotateX: 0,
            scale: 1,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 105%', end: 'top 50%', scrub: 0.9 },
          }
        );
      });

      /* ---------- Stat count-up ---------- */
      all('[data-fx="stat"]').forEach((el) => {
        const match = (el.textContent ?? '').match(/^(\d+)(.*)$/);
        if (!match) return;
        const end = Number(match[1]);
        const suffix = match[2];
        const counter = { v: 0 };
        el.textContent = `0${suffix}`;
        gsap.to(counter, {
          v: end,
          duration: 2,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 92%', once: true },
          onUpdate: () => {
            el.textContent = `${Math.round(counter.v)}${suffix}`;
          },
        });
      });

      /* ---------- Contact headline: slams in from both sides ---------- */
      all('[data-fx="contact-line"]').forEach((el) => {
        const dir = Number(el.getAttribute('data-dir') ?? 1);
        gsap.fromTo(
          el,
          { xPercent: 45 * dir, opacity: 0, scale: 0.9, transformOrigin: dir < 0 ? '0% 50%' : '100% 50%' },
          {
            xPercent: 0,
            opacity: 1,
            scale: 1,
            ease: 'power3.out',
            scrollTrigger: { trigger: '#contact', start: 'top 75%', end: 'top 20%', scrub: 0.9 },
          }
        );
      });

      /* ---------- Giant wordmark: letters rise as you arrive ---------- */
      all('[data-fx="wordmark"]').forEach((el) => {
        const target = el.querySelector('.wordmark');
        if (!target) return;
        const split = new SplitText(target, { type: 'chars', mask: 'chars', charsClass: 'fx-char' });
        gsap.from(split.chars, {
          yPercent: 110,
          rotate: 8,
          stagger: 0.06,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 98%', end: 'top 55%', scrub: 0.8 },
        });
      });

      /* ---------- Velocity skew on the marquee ---------- */
      const skew = gsap.quickTo('.marquee', 'skewX', { duration: 0.5, ease: 'power3' });
      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => skew(gsap.utils.clamp(-10, 10, self.getVelocity() / -260)),
      });
    });

    root.classList.add('fx-ready');
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    document.fonts?.ready.then(refresh);

    cleanup = () => {
      window.removeEventListener('load', refresh);
      ctx.revert();
      root.classList.remove('fx-smooth');
    };
  };

  // Fonts change line breaks; split only once they settle.
  const failsafe = window.setTimeout(() => root.classList.add('fx-ready'), 2500);
  (document.fonts?.ready ?? Promise.resolve()).then(() => {
    window.clearTimeout(failsafe);
    run();
  });

  return () => {
    killed = true;
    window.clearTimeout(failsafe);
    cleanup();
  };
}
