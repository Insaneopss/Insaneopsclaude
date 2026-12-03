import React, { useEffect, useRef } from 'react';

type P = { x: number; y: number; r: number; vx: number; vy: number; a: number; tw: number; ts: number };
type S = { img: HTMLCanvasElement; x: number; y: number; size: number; vx: number; vy: number; rot: number; vr: number; a: number; ph: number };

// Particles stay red (INSANE theme)
const COLOR = '255,40,60';
// Smoke: mostly smoky violet-grey with a couple of faint red-tinted clouds
const SMOKE = ['150,130,190', '150,130,190', '150,130,190', '150,130,190', '150,130,190', '175,55,65', '175,55,65'];

const makeSprite = (rgb: string) => {
  const s = document.createElement('canvas');
  s.width = s.height = 256;
  const c = s.getContext('2d')!;
  for (let i = 0; i < 16; i++) {
    const x = 70 + Math.random() * 116, y = 70 + Math.random() * 116, r = 38 + Math.random() * 62;
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(${rgb},0.45)`);
    g.addColorStop(1, `rgba(${rgb},0)`);
    c.fillStyle = g;
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fill();
  }
  return s;
};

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
    let clouds: S[] = [];

    const make = (initial: boolean): P => ({
      x: initial ? Math.random() * w : -10,
      y: Math.random() * h,
      r: 0.6 + Math.random() * 1.5,
      vx: 12 + Math.random() * 34,
      vy: (Math.random() - 0.5) * 6,
      a: 0.5 + Math.random() * 0.4,
      tw: Math.random() * Math.PI * 2,
      ts: 0.8 + Math.random() * 1.6,
    });

    const makeCloud = (i: number): S => ({
      img: makeSprite(SMOKE[i % SMOKE.length]),
      x: Math.random() * w,
      y: Math.random() * h,
      size: Math.max(w, h) * (0.45 + Math.random() * 0.4),
      vx: 5 + Math.random() * 9,
      vy: (Math.random() - 0.5) * 4,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.04,
      a: 0.11 + Math.random() * 0.09,
      ph: Math.random() * Math.PI * 2,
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
      const count = Math.min(140, Math.max(60, Math.floor((w * h) / 7000)));
      parts = Array.from({ length: count }, () => make(true));
      clouds = Array.from({ length: w < 700 ? 5 : 7 }, (_, i) => makeCloud(i));
    };

    const frame = (t: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min((t - last) / 1000 || 0.016, 0.05);
      last = t;
      ctx.clearRect(0, 0, w, h);

      // Smoke / clouds (drawn first, behind particles)
      ctx.globalCompositeOperation = 'source-over';
      for (const c of clouds) {
        c.x += c.vx * dt;
        c.y += c.vy * dt;
        c.rot += c.vr * dt;
        if (c.x - c.size / 2 > w) c.x = -c.size / 2;
        ctx.save();
        ctx.globalAlpha = c.a * (0.7 + 0.3 * Math.sin(t / 3000 + c.ph));
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rot);
        ctx.drawImage(c.img, -c.size / 2, -c.size / 2, c.size, c.size);
        ctx.restore();
      }

      // Red particles (softer glow)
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
        const rad = p.r * 3.6;
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, rad);
        g.addColorStop(0, `rgba(${COLOR},${alpha})`);
        g.addColorStop(0.35, `rgba(${COLOR},${alpha * 0.3})`);
        g.addColorStop(1, `rgba(${COLOR},0)`);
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
      {/* Original colour lights, glow toned down */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#7b2eda]/[0.14] blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#ff3333]/[0.07] blur-[120px] rounded-full" />
      <div className="absolute top-[40%] right-[10%] w-[20%] h-[20%] bg-[#ff44cc]/[0.06] blur-[100px] rounded-full" />
      <canvas ref={ref} className="absolute inset-0" />
      {/* Soft vignette for a premium, cinematic frame */}
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.55) 100%)' }} />
    </div>
  );
};
