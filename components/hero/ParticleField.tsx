"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  r: number;
  sx: number;
  sy: number;
  alpha: number;
  phase: number;
  twinkle: number;
};

type ParticleFieldProps = {
  /** Number of particles to render (scaled down on mobile / reduced motion). */
  count?: number;
  className?: string;
};

/**
 * Canvas-based ambient particle field — slow-drifting golden dust.
 * Respects device pixel ratio, container resize, and reduced motion.
 */
export default function ParticleField({
  count = 70,
  className,
}: ParticleFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    let raf = 0;
    let particles: Particle[] = [];
    let visible = true;

    const spawn = (): Particle => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.6 + Math.random() * 1.6,
      sx: (Math.random() - 0.5) * 0.28,
      sy: (Math.random() - 0.5) * 0.28,
      alpha: 0.15 + Math.random() * 0.5,
      phase: Math.random() * Math.PI * 2,
      twinkle: 0.012 + Math.random() * 0.03,
    });

    const resize = () => {
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = reduced ? Math.floor(count / 4) : count;
      particles = Array.from({ length: n }, spawn);
    };

    const draw = (t: number) => {
      if (!visible) return;
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.sx;
        p.y += p.sy;
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        const shimmer = Math.sin(t * p.twinkle + p.phase) * 0.5 + 0.5;
        const a = p.alpha * (reduced ? 1 : 0.35 + 0.65 * shimmer);

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201,168,106,${a.toFixed(3)})`;
        ctx.fill();
      }
      if (!reduced) raf = requestAnimationFrame(draw);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0].isIntersecting;
        if (visible && !reduced) raf = requestAnimationFrame(draw);
      },
      { threshold: 0 }
    );
    io.observe(canvas);

    if (!reduced) raf = requestAnimationFrame(draw);

    return () => {
      ro.disconnect();
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [count]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      aria-hidden
    />
  );
}