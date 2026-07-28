import React, { useEffect, useRef } from 'react';

type Particle = {
  x: number;
  y: number;
  tx: number;
  ty: number;
  vx: number;
  vy: number;
  a: number;
  size: number;
  wob: number;
  gold: boolean;
};

type ParticleTextProps = {
  text: string;
  /** Start gathering the particles into the word. */
  active: boolean;
  /** Release the particles and let the word dissolve. */
  dissolve?: boolean;
  className?: string;
  /** Font size as a fraction of container width. */
  scale?: number;
  letterSpacing?: number;
};

/**
 * A field of drifting motes that slowly assembles itself into a word,
 * then breathes there before dissolving back into the dark.
 * Used for the loader ("VEDANT") and the ending ("STILL HERE.").
 */
export function ParticleText({
  text,
  active,
  dissolve = false,
  className = '',
  scale = 0.16,
  letterSpacing = 0.16
}: ParticleTextProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(active);
  const dissolveRef = useRef(dissolve);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);
  useEffect(() => {
    dissolveRef.current = dissolve;
  }, [dissolve]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles: Particle[] = [];
    let raf = 0;
    let t = 0;

    const sampleTargets = (): {x: number;y: number;}[] => {
      const off = document.createElement('canvas');
      off.width = Math.max(1, Math.floor(width));
      off.height = Math.max(1, Math.floor(height));
      const octx = off.getContext('2d');
      if (!octx) return [];

      const fontSize = Math.max(
        26,
        Math.min(width * scale, height * 0.55, 190)
      );
      octx.fillStyle = '#fff';
      octx.textAlign = 'center';
      octx.textBaseline = 'middle';
      try {
        // Not supported everywhere — harmless when it isn't.
        ;(octx as unknown as {letterSpacing: string;}).letterSpacing = `${
        fontSize * letterSpacing}px`;

      } catch {

        /* ignore */}
      octx.font = `300 ${fontSize}px "Cormorant Garamond", Georgia, serif`;

      let measured = octx.measureText(text).width;
      if (measured > width * 0.9) {
        const shrunk = fontSize * (width * 0.9 / measured);
        try {
          ;(octx as unknown as {letterSpacing: string;}).letterSpacing = `${
          shrunk * letterSpacing}px`;

        } catch {

          /* ignore */}
        octx.font = `300 ${shrunk}px "Cormorant Garamond", Georgia, serif`;
        measured = octx.measureText(text).width;
      }
      octx.fillText(text, width / 2, height / 2);

      let data: Uint8ClampedArray;
      try {
        data = octx.getImageData(0, 0, off.width, off.height).data;
      } catch {
        return [];
      }

      const maxPoints = width < 640 ? 620 : 1350;
      let step = width < 640 ? 4 : 4;
      let pts: {x: number;y: number;}[] = [];

      for (let attempt = 0; attempt < 5; attempt++) {
        pts = [];
        for (let y = 0; y < off.height; y += step) {
          for (let x = 0; x < off.width; x += step) {
            const idx = (y * off.width + x) * 4 + 3;
            if (data[idx] > 140) pts.push({ x, y });
          }
        }
        if (pts.length <= maxPoints) break;
        step += 1;
      }
      return pts;
    };

    const build = () => {
      const rect = parent.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targets = sampleTargets();
      particles = targets.map((p) => {
        const ang = Math.random() * Math.PI * 2;
        const rad = Math.max(width, height) * (0.35 + Math.random() * 0.7);
        return {
          x: width / 2 + Math.cos(ang) * rad,
          y: height / 2 + Math.sin(ang) * rad * 0.6,
          tx: p.x,
          ty: p.y,
          vx: 0,
          vy: 0,
          a: 0,
          size: 0.55 + Math.random() * 1.05,
          wob: Math.random() * Math.PI * 2,
          gold: Math.random() > 0.9
        };
      });
    };

    build();
    const onResize = () => build();
    window.addEventListener('resize', onResize);

    const render = () => {
      t += 0.016;
      ctx.clearRect(0, 0, width, height);

      const gathering = activeRef.current && !dissolveRef.current;
      const releasing = dissolveRef.current;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (gathering) {
          p.x += (p.tx - p.x) * 0.038 + Math.sin(t * 0.9 + p.wob) * 0.06;
          p.y += (p.ty - p.y) * 0.038 + Math.cos(t * 0.8 + p.wob) * 0.06;
          p.a += (1 - p.a) * 0.03;
        } else if (releasing) {
          if (p.vx === 0 && p.vy === 0) {
            const ang = Math.random() * Math.PI * 2;
            const spd = 0.25 + Math.random() * 1.1;
            p.vx = Math.cos(ang) * spd;
            p.vy = Math.sin(ang) * spd - 0.28;
          }
          p.x += p.vx;
          p.y += p.vy;
          p.vy -= 0.0035;
          p.a *= 0.982;
        } else {
          p.x += Math.sin(t * 0.5 + p.wob) * 0.12;
          p.y += Math.cos(t * 0.42 + p.wob) * 0.1;
          p.a += (0.12 - p.a) * 0.02;
        }

        if (p.a < 0.004) continue;
        ctx.beginPath();
        ctx.fillStyle = p.gold ?
        `rgba(201, 162, 95, ${p.a})` :
        `rgba(242, 236, 225, ${p.a * 0.92})`;
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, [text, scale, letterSpacing]);

  return (
    <div className={`relative ${className}`} aria-label={text} role="img">
      <canvas ref={canvasRef} className="absolute inset-0" />
    </div>);

}