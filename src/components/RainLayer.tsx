import React, { useEffect, useRef } from 'react';

type Drop = {
  x: number;
  y: number;
  len: number;
  spd: number;
  a: number;
};

/**
 * Soft vertical rain, tied to a section. Only renders while the section is
 * on screen so the rest of the film stays cheap.
 */
export function RainLayer() {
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
    let drops: Drop[] = [];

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

      const count = Math.round(Math.min(160, Math.max(50, width / 8)));
      drops = new Array(count).fill(0).map(() => ({
        x: Math.random() * width,
        y: Math.random() * height,
        len: 14 + Math.random() * 46,
        spd: 1.4 + Math.random() * 3.4,
        a: 0.05 + Math.random() * 0.16
      }));
    };

    const render = () => {
      if (!visible) {
        raf = requestAnimationFrame(render);
        return;
      }
      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = 0.8;
      for (let i = 0; i < drops.length; i++) {
        const d = drops[i];
        d.y += d.spd;
        d.x += d.spd * 0.14;
        if (d.y > height) {
          d.y = -d.len;
          d.x = Math.random() * width;
        }
        if (d.x > width) d.x = -4;
        ctx.strokeStyle = `rgba(190, 205, 230, ${d.a})`;
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x - d.len * 0.12, d.y + d.len);
        ctx.stroke();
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
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      aria-hidden="true" />);


}