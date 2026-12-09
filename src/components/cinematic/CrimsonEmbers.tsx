import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

interface Ember {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  phase: number;
  gold: boolean;
  bokeh: boolean;
}

export function CrimsonEmbers({ density = 38 }: { density?: number }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isMobile = window.innerWidth < 768;
    const count = isMobile ? Math.min(16, density) : density;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const pointer = { x: -9999, y: -9999 };

    const embers: Ember[] = Array.from({ length: count }, () => {
      const bokeh = Math.random() > 0.82;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: bokeh ? 2.6 + Math.random() * 2.4 : 0.8 + Math.random() * 1.8,
        vx: (Math.random() - 0.5) * 0.35,
        vy: -(0.22 + Math.random() * 0.58),
        alpha: bokeh ? 0.14 + Math.random() * 0.22 : 0.28 + Math.random() * 0.58,
        phase: Math.random() * Math.PI * 2,
        gold: Math.random() > 0.3,
        bokeh,
      };
    });

    let rafId = 0;
    let tick = 0;

    const render = () => {
      tick += 0.018;
      ctx.clearRect(0, 0, width, height);

      for (const e of embers) {
        // Gentle serpent-like sinusoidal sway as embers rise
        const sway = Math.sin(tick + e.phase) * 0.28;
        e.x += e.vx + sway;
        e.y += e.vy;

        // Subtle desktop pointer turbulence
        if (!isMobile && pointer.x > 0) {
          const dx = e.x - pointer.x;
          const dy = e.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 110 && dist > 1) {
            const push = (110 - dist) / 110;
            e.x += (dx / dist) * push * 0.9;
            e.y += (dy / dist) * push * 0.45;
          }
        }

        if (e.y < -14) {
          e.y = height + 14;
          e.x = Math.random() * width;
        }
        if (e.x < -14) e.x = width + 14;
        if (e.x > width + 14) e.x = -14;

        const flicker = 0.72 + 0.28 * Math.sin(tick * 2.4 + e.phase);
        const a = e.alpha * flicker;

        if (e.bokeh) {
          const grad = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, e.r * 3.2);
          if (e.gold) {
            grad.addColorStop(0, `rgba(245, 220, 155, ${a})`);
            grad.addColorStop(1, 'rgba(212, 175, 55, 0)');
          } else {
            grad.addColorStop(0, `rgba(197, 26, 24, ${a})`);
            grad.addColorStop(1, 'rgba(146, 11, 11, 0)');
          }
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(e.x, e.y, e.r * 3.2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
          ctx.fillStyle = e.gold
            ? `rgba(245, 220, 155, ${a})`
            : `rgba(197, 26, 24, ${a * 0.9})`;
          ctx.fill();
        }
      }
      rafId = window.requestAnimationFrame(render);
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    const handleMove = (ev: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = ev.clientX - rect.left;
      pointer.y = ev.clientY - rect.top;
    };

    const handleLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mouseleave', handleLeave);
    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseleave', handleLeave);
    };
  }, [density, reduceMotion]);

  if (reduceMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
    />
  );
}
