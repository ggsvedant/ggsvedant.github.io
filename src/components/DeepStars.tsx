import React, { useEffect, useRef } from 'react';

type BigStar = {
  x: number;
  y: number;
  z: number;
  r: number;
  phase: number;
};

/**
 * Deep space layer for the closing chapters — larger, slower stars with a
 * gentle drift toward the viewer. Pauses when off screen.
 */
export function DeepStars({ density = 1 }: {density?: number;}) {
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
    let stars: BigStar[] = [];
    let t = 0;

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

      const count = Math.round(
        Math.min(220, Math.max(60, width * height / 11000 * density))
      );
      stars = new Array(count).fill(0).map(() => {
        const z = Math.random();
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          z,
          r: 0.4 + z * 2.1,
          phase: Math.random() * Math.PI * 2
        };
      });
    };

    const render = () => {
      if (!visible) {
        raf = requestAnimationFrame(render);
        return;
      }
      t += 0.006;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.y -= 0.035 + s.z * 0.09;
        if (s.y < -6) {
          s.y = height + 6;
          s.x = Math.random() * width;
        }
        const tw = 0.5 + Math.sin(t * (0.8 + s.z) * 2 + s.phase) * 0.45;
        const alpha = (0.16 + s.z * 0.6) * tw;

        ctx.beginPath();
        ctx.fillStyle = `rgba(232, 238, 250, ${alpha})`;
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();

        if (s.z > 0.78) {
          const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 12);
          g.addColorStop(0, `rgba(200, 214, 240, ${alpha * 0.16})`);
          g.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r * 12, 0, Math.PI * 2);
          ctx.fill();
        }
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
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      aria-hidden="true" />);


}