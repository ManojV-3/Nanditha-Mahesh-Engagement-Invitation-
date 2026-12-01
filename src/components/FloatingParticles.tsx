import { useEffect, useRef } from 'react';

interface Props {
  /** `petals` = rose petals drifting down, `dust` = antique-gold sparkles drifting up */
  variant?: 'dust' | 'petals';
  /** 0.3 – 2 */
  density?: number;
  className?: string;
}

interface P {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  phase: number;
  speed: number;
  alpha: number;
  rot: number;
  vr: number;
  hue: number;
}

const PETAL_FILLS = ['#A52A35', '#8E1730', '#740F26', '#C4424D', '#F3E2C3'];

function drawPetal(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, rot: number, fill: string, flip: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(1, flip);
  ctx.beginPath();
  ctx.moveTo(0, -s);
  ctx.bezierCurveTo(s * 0.95, -s * 0.6, s * 0.8, s * 0.7, 0, s);
  ctx.bezierCurveTo(-s * 0.7, s * 0.6, -s * 0.8, -s * 0.5, 0, -s);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.restore();
}

/**
 * Lightweight canvas particles. Pauses when off-screen or when the tab is hidden;
 * draws one still frame for prefers-reduced-motion.
 */
export default function FloatingParticles({ variant = 'dust', density = 1, className = '' }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const petals = variant === 'petals';
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    let particles: P[] = [];

    const make = (initial: boolean): P => ({
      x: Math.random() * w,
      y: initial ? Math.random() * h : petals ? -20 : h + 20,
      r: petals ? 5 + Math.random() * 6 : 0.8 + Math.random() * 2,
      vx: (Math.random() - 0.5) * (petals ? 0.5 : 0.18),
      vy: petals ? 0.35 + Math.random() * 0.55 : -(0.06 + Math.random() * 0.22),
      phase: Math.random() * Math.PI * 2,
      speed: 0.6 + Math.random() * 1.4,
      alpha: petals ? 0.55 + Math.random() * 0.4 : 0.4 + Math.random() * 0.55,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.02,
      hue: Math.floor(Math.random() * PETAL_FILLS.length),
    });

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const base = (w * h) / (petals ? 52000 : 15000);
      const count = Math.round(Math.min(petals ? 14 : 48, Math.max(petals ? 5 : 8, base * density)));
      particles = Array.from({ length: count }, () => make(true));
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        const tw = 0.6 + 0.4 * Math.sin(t * 0.001 * p.speed + p.phase);
        if (petals) {
          ctx.globalAlpha = p.alpha;
          const flip = Math.cos(t * 0.0011 * p.speed + p.phase); // tumbling effect
          drawPetal(ctx, p.x, p.y, p.r, p.rot, PETAL_FILLS[p.hue], Math.abs(flip) * 0.7 + 0.3);
        } else {
          ctx.globalAlpha = p.alpha * tw;
          const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3.4);
          g.addColorStop(0, 'rgba(236,208,140,1)');
          g.addColorStop(0.35, 'rgba(198,161,91,0.6)');
          g.addColorStop(1, 'rgba(198,161,91,0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 3.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    const step = (t: number) => {
      if (visible && !document.hidden) {
        for (const p of particles) {
          p.x += p.vx + Math.sin(t * 0.0006 * p.speed + p.phase) * (petals ? 0.45 : 0.12);
          p.y += p.vy;
          p.rot += p.vr;
          if (p.y < -30 || p.y > h + 30 || p.x < -30 || p.x > w + 30) Object.assign(p, make(false));
        }
        draw(t);
      }
      raf = requestAnimationFrame(step);
    };

    resize();
    if (reduce) draw(0);
    else raf = requestAnimationFrame(step);

    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) draw(0);
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [variant, density]);

  return <canvas ref={ref} className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} aria-hidden="true" />;
}
