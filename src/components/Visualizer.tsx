import React, { useEffect, useRef } from 'react';

/**
 * A silent music visualiser — a slow, breathing waveform that suggests a
 * score playing somewhere just out of earshot. Purely visual.
 */
export function Visualizer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let raf = 0;
    let visible = false;
    let t = 0;
    let bars = 0;
    let seeds: number[] = [];

    const build = () => {
      const rect = parent.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      bars = Math.max(24, Math.min(72, Math.floor(width / 16)));
      seeds = new Array(bars).fill(0).map(() => Math.random() * Math.PI * 2);
    };

    const render = () => {
      if (!visible) {
        raf = requestAnimationFrame(render);
        return;
      }
      t += 0.011;
      ctx.clearRect(0, 0, width, height);

      const gap = width / bars;
      const barW = Math.max(1.2, gap * 0.22);
      const mid = height / 2;

      for (let i = 0; i < bars; i++) {
        const centerDist = Math.abs(i - (bars - 1) / 2) / ((bars - 1) / 2);
        const envelope = Math.pow(1 - centerDist, 1.5);
        const wave =
        Math.sin(t * 1.6 + seeds[i]) * 0.5 +
        Math.sin(t * 0.7 + i * 0.32) * 0.34 +
        Math.sin(t * 2.7 + i * 0.11) * 0.16;
        const h = Math.max(1.5, height * 0.42 * envelope * (0.28 + Math.abs(wave)));
        const x = gap * i + gap / 2 - barW / 2;
        const alpha = 0.1 + envelope * 0.45;

        ctx.fillStyle = `rgba(242, 236, 225, ${alpha})`;
        ctx.fillRect(x, mid - h / 2, barW, h);

        ctx.fillStyle = `rgba(201, 162, 95, ${alpha * 0.35})`;
        ctx.fillRect(x, mid - h / 2 - 1, barW, 1);
      }

      raf = requestAnimationFrame(render);
    };

    build();
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0].isIntersecting;
      },
      { threshold: 0 }
    );
    io.observe(parent);
    const onResize = () => build();
    window.addEventListener('resize', onResize);
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <div className="relative w-full h-24 sm:h-28" aria-hidden="true">
      <canvas ref={canvasRef} className="absolute inset-0" />
    </div>);

}