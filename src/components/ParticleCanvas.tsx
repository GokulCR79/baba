import { useEffect, useRef, type MutableRefObject } from 'react';

export interface SpotlightCoords {
  x: number;
  y: number;
  radius: number;
  hovered: boolean;
}

interface ParticleCanvasProps {
  spotlightRef: MutableRefObject<SpotlightCoords>;
  density: 'subtle' | 'standard' | 'dense';
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  baseAlpha: number;
  phase: number;
  speed: number;
  hueShift: boolean;
}

const DENSITY_COUNT: Record<ParticleCanvasProps['density'], number> = {
  subtle: 28,
  standard: 48,
  dense: 68,
};

export function ParticleCanvas({ spotlightRef, density }: ParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles: Particle[] = [];
    let rafId = 0;

    const createParticles = (count: number) => {
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: -(0.12 + Math.random() * 0.34),
        size: 1.1 + Math.random() * 2.1,
        baseAlpha: 0.18 + Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2,
        speed: 0.012 + Math.random() * 0.022,
        hueShift: Math.random() > 0.35,
      }));
    };

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createParticles(DENSITY_COUNT[density]);
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const spot = spotlightRef.current;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          p.phase += p.speed;
          p.x += p.vx + Math.sin(p.phase * 0.6) * 0.14;
          p.y += p.vy;

          // Wrap edges cleanly
          if (p.y < -12) {
            p.y = height + 12;
            p.x = Math.random() * width;
          }
          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;
        }

        // Brighten particles caught inside the spotlight radius
        const dx = p.x - spot.x;
        const dy = p.y - spot.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const proximity = Math.max(0, 1 - dist / (spot.radius * 1.45));

        const pulse = 0.65 + 0.35 * Math.sin(p.phase);
        const alpha = Math.min(0.95, p.baseAlpha * pulse + proximity * 0.55);
        const radius = p.size + proximity * 1.1;

        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        const color = p.hueShift ? `rgba(0, 255, 157, ${alpha})` : `rgba(16, 185, 129, ${alpha})`;
        ctx.fillStyle = color;
        ctx.shadowColor = '#00ff9d';
        ctx.shadowBlur = 8 + proximity * 14;
        ctx.fill();
        ctx.restore();
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [density, spotlightRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 h-full w-full"
    />
  );
}
