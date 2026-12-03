import React, { useEffect, useRef } from 'react';

type P = { c: string; x: number; y: number; r: number; vx: number; vy: number; a: number; tw: number; ts: number };

// Mixed palette: mostly purple/cyan/pink, red only a small accent
const PALETTE = [
  '150,90,255', '150,90,255', '150,90,255', '150,90,255',
  '24,184,255', '24,184,255', '24,184,255',
  '255,68,204', '255,68,204',
  '255,40,60',
];

export const CyberBackground: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0, h = 0, raf = 0, last = 0;
    let parts: P[] = [];

    const make = (initial: boolean): P => ({
      c: PALETTE[Math.floor(Math.random() * PALETTE.length)],
      x: initial ? Math.random() * w : -10,
      y: Math.random() * h,
      r: 0.5 + Math.random() * 1.1,
      vx: 6 + Math.random() * 16, // slow smooth drift
      vy: (Math.random() - 0.5) * 6,
      a: 0.35 + Math.random() * 0.4,
      tw: Math.random() * Math.PI * 2,
      ts: 0.8 + Math.random() * 1.6,
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(70, Math.max(28, Math.floor((w * h) / 14000)));
      parts = Array.from({ length: count }, () => make(true));
    };

    const frame = (t: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min((t - last) / 1000 || 0.016, 0.05);
      last = t;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt + Math.sin(t / 1600 + p.tw) * 0.12;
        p.tw += p.ts * dt;
        if (p.x > w + 20 || p.y < -10 || p.y > h + 10) {
          parts[i] = make(false);
          continue;
        }
        const alpha = p.a * (0.6 + 0.4 * Math.sin(p.tw));
        const rad = p.r * 4.5;
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, rad);
        g.addColorStop(0, `rgba(${p.c},${alpha})`);
        g.addColorStop(0.4, `rgba(${p.c},${alpha * 0.4})`);
        g.addColorStop(1, `rgba(${p.c},0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, rad, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = 'source-over';
    };

    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && !reduce) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    resize();
    if (reduce) {
      frame(performance.now());
      cancelAnimationFrame(raf);
    } else {
      raf = requestAnimationFrame(frame);
    }
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <div className="aurora aurora-a" />
      <div className="aurora aurora-b" />
      <div className="aurora aurora-c" />
      <div className="bg-grid" />
      <div className="light-sweep" />
      <canvas ref={ref} className="absolute inset-0" />
    </div>
  );
};
