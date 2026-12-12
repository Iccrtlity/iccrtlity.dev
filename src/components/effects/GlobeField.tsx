import React, { useEffect, useRef } from 'react';

/**
 * Lightweight 3D point-globe. Perf notes:
 *  - ~240 nodes, links batched into 3 alpha buckets (3 strokes/frame, not thousands)
 *  - capped DPR, runs at most ~45fps, paused offscreen / hidden tab / fully scrolled away
 */
const POINTS = 240;
const BUCKETS = 3;
const FRAME_MS = 1000 / 45;

type P = { x: number; y: number; z: number };

const GlobeField: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const pts: P[] = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < POINTS; i++) {
      const y = 1 - (i / (POINTS - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      pts.push({ x: Math.cos(golden * i) * r, y, z: Math.sin(golden * i) * r });
    }

    let w = 0;
    let h = 0;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const mouse = { x: 0, y: 0, tx: 0, ty: 0, px: -9999, py: -9999 };
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.tx = (e.clientX - rect.left) / rect.width - 0.5;
      mouse.ty = (e.clientY - rect.top) / rect.height - 0.5;
      mouse.px = e.clientX - rect.left;
      mouse.py = e.clientY - rect.top;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    let visible = true;
    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    io.observe(canvas);

    const sx = new Float32Array(POINTS);
    const sy = new Float32Array(POINTS);
    const sz = new Float32Array(POINTS);

    let raf = 0;
    let last = 0;
    let rot = 0;

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible || document.hidden || now - last < FRAME_MS) return;
      last = now;

      const time = now / 1000;
      mouse.x += (mouse.tx - mouse.x) * 0.08;
      mouse.y += (mouse.ty - mouse.y) * 0.08;
      if (!reduced) rot += 0.004;

      const scrollFade = Math.max(0, 1 - window.scrollY / (window.innerHeight * 0.9));
      ctx.clearRect(0, 0, w, h);
      if (scrollFade <= 0.01) return;

      const grow = 1 + (1 - scrollFade) * (1 - scrollFade) * 2.4;
      const radius = Math.min(w, h) * (w < 640 ? 0.4 : 0.56) * grow;
      const cx = w / 2;
      const cy = h * 0.5 + window.scrollY * 0.18;
      const ay = rot + mouse.x * 1.1;
      const ax = -0.35 + mouse.y * 0.7;
      const cosY = Math.cos(ay), sinY = Math.sin(ay);
      const cosX = Math.cos(ax), sinX = Math.sin(ax);
      const breathe = 1 + Math.sin(time * 0.9) * 0.015;
      const scale = radius * 1.9 * breathe;

      for (let i = 0; i < POINTS; i++) {
        const p = pts[i];
        const x1 = p.x * cosY + p.z * sinY;
        const z1 = -p.x * sinY + p.z * cosY;
        const y1 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;
        const persp = 1 / (1.9 - z2 * 0.55);
        sx[i] = cx + x1 * scale * persp;
        sy[i] = cy + y1 * scale * persp;
        sz[i] = z2;
      }

      // links: batched into alpha buckets
      const linkPaths: Path2D[] = [];
      for (let b = 0; b < BUCKETS; b++) linkPaths.push(new Path2D());
      const maxPx = radius * 0.3;
      const maxSq = maxPx * maxPx;
      for (let i = 0; i < POINTS; i++) {
        if (sz[i] < -0.1) continue;
        for (let j = i + 1; j < POINTS; j++) {
          if (sz[j] < -0.1) continue;
          const dx = sx[i] - sx[j];
          const dy = sy[i] - sy[j];
          const d2 = dx * dx + dy * dy;
          if (d2 < maxSq) {
            const bucket = Math.min(BUCKETS - 1, Math.floor((1 - d2 / maxSq) * BUCKETS));
            linkPaths[bucket].moveTo(sx[i], sy[i]);
            linkPaths[bucket].lineTo(sx[j], sy[j]);
          }
        }
      }
      ctx.lineWidth = 0.9;
      for (let b = 0; b < BUCKETS; b++) {
        ctx.strokeStyle = `rgba(248, ${70 + b * 25}, ${60 + b * 20}, ${(0.16 + b * 0.2) * scrollFade})`;
        ctx.stroke(linkPaths[b]);
      }

      // nodes: 3 depth buckets, one fill each
      for (let layer = 0; layer < 3; layer++) {
        const path = new Path2D();
        const lo = -1 + layer * (2 / 3);
        const hi = lo + 2 / 3;
        const size = 1.1 + layer * 1.1;
        for (let i = 0; i < POINTS; i++) {
          if (sz[i] >= lo && (sz[i] < hi || layer === 2)) {
            path.moveTo(sx[i] + size, sy[i]);
            path.arc(sx[i], sy[i], size, 0, 6.2832);
          }
        }
        ctx.fillStyle = `rgba(255, ${90 + layer * 40}, ${70 + layer * 25}, ${(0.35 + layer * 0.3) * scrollFade})`;
        ctx.fill(path);
      }

      // cursor halo on nearby nodes
      for (let i = 0; i < POINTS; i++) {
        if (sz[i] < 0) continue;
        const dm = Math.hypot(sx[i] - mouse.px, sy[i] - mouse.py);
        if (dm < 120) {
          const near = 1 - dm / 120;
          ctx.fillStyle = `rgba(255, 120, 90, ${near * 0.35 * scrollFade})`;
          ctx.beginPath();
          ctx.arc(sx[i], sy[i], 3 + near * 8, 0, 6.2832);
          ctx.fill();
        }
      }
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="globe-field" aria-hidden />;
};

export default React.memo(GlobeField);
