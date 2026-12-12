import React, { useEffect, useRef } from 'react';

/**
 * Fixed full-page ember particles. Cheap: sprite blitting (drawImage), ~90 particles,
 * 40fps cap, scroll-velocity wind, pointer repel, pauses when the tab is hidden.
 */
const COUNT = 90;
const FRAME_MS = 1000 / 40;

type Ember = { x: number; y: number; z: number; vx: number; vy: number; ph: number; hot: number };

const makeSprite = (size: number, inner: string, outer: string) => {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d')!;
  const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, inner);
  grad.addColorStop(0.25, outer);
  grad.addColorStop(1, 'rgba(255, 40, 20, 0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return c;
};

const EmberField: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = window.innerWidth;
    let h = window.innerHeight;
    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const hotSprite = makeSprite(64, 'rgba(255, 235, 200, 1)', 'rgba(255, 90, 40, 0.85)');
    const coolSprite = makeSprite(64, 'rgba(255, 150, 120, 1)', 'rgba(220, 30, 40, 0.7)');

    const spawn = (initial: boolean): Ember => ({
      x: Math.random() * w,
      y: initial ? Math.random() * h : h + 20,
      z: 0.3 + Math.random() * 0.9,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -(0.25 + Math.random() * 0.7),
      ph: Math.random() * 6.28,
      hot: Math.random(),
    });
    const embers = Array.from({ length: COUNT }, () => spawn(true));

    const mouse = { x: -9999, y: -9999 };
    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    // click bursts
    type Spark = { x: number; y: number; vx: number; vy: number; life: number };
    const sparks: Spark[] = [];
    const onDown = (e: PointerEvent) => {
      for (let i = 0; i < 36; i++) {
        const a = Math.random() * 6.2832;
        const sp = 1.5 + Math.random() * 6;
        sparks.push({ x: e.clientX, y: e.clientY, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 1, life: 1 });
      }
      if (sparks.length > 160) sparks.splice(0, sparks.length - 160);
    };
    window.addEventListener('pointerdown', onDown, { passive: true });

    let lastScroll = window.scrollY;
    let wind = 0;
    let raf = 0;
    let last = 0;

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (document.hidden || now - last < FRAME_MS) return;
      const dt = Math.min((now - last) / 16.7, 3);
      last = now;

      const sy = window.scrollY;
      wind += ((sy - lastScroll) * 0.06 - wind) * 0.15;
      lastScroll = sy;

      ctx.clearRect(0, 0, w, h);
      const t = now / 1000;
      for (let i = 0; i < COUNT; i++) {
        const e = embers[i];
        e.x += (e.vx + Math.sin(t * 0.9 + e.ph) * 0.35) * dt * e.z;
        e.y += (e.vy * e.z - wind * e.z) * dt;

        const dx = e.x - mouse.x;
        const dy = e.y - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 14000) {
          const f = (1 - d2 / 14000) * 2.2;
          e.x += (dx / (Math.sqrt(d2) + 1)) * f * dt;
          e.y += (dy / (Math.sqrt(d2) + 1)) * f * dt;
        }

        if (e.y < -30 || e.y > h + 60 || e.x < -30 || e.x > w + 30) {
          embers[i] = spawn(false);
          if (wind < -1) embers[i].y = -20;
          continue;
        }

        const flicker = 0.55 + 0.45 * Math.sin(t * 5 + e.ph * 3);
        const streak = Math.abs(wind) * e.z * 9;
        if (streak > 14) {
          ctx.globalAlpha = Math.min(0.9, 0.15 + e.z * 0.4 + streak / 220);
          ctx.strokeStyle = e.hot > 0.6 ? '#ffb27a' : '#ff4a3a';
          ctx.lineWidth = 0.8 + e.z * 1.4;
          ctx.beginPath();
          ctx.moveTo(e.x, e.y);
          ctx.lineTo(e.x, e.y + Math.sign(wind) * Math.min(220, streak * 2.2));
          ctx.stroke();
          continue;
        }
        const size = (10 + e.z * 18) * (0.8 + flicker * 0.4);
        ctx.globalAlpha = Math.min(1, (0.25 + e.z * 0.5) * flicker);
        ctx.drawImage(e.hot > 0.6 ? hotSprite : coolSprite, e.x - size / 2, e.y - size / 2, size, size);
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.vx *= 0.965;
        s.vy = s.vy * 0.965 + 0.08 * dt;
        s.life -= 0.022 * dt;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        const size = 8 + s.life * 22;
        ctx.globalAlpha = s.life;
        ctx.drawImage(hotSprite, s.x - size / 2, s.y - size / 2, size, size);
      }
      ctx.globalAlpha = 1;
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
    };
  }, []);

  return <canvas ref={canvasRef} className="ember-field" aria-hidden />;
};

export default React.memo(EmberField);
