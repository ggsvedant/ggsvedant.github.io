import React, { useEffect, useRef } from 'react';

type Star = {
  x: number;
  y: number;
  depth: number;
  r: number;
  phase: number;
  speed: number;
  warm: boolean;
};

type Dust = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  a: number;
};

/**
 * The living backdrop: drifting starfield with parallax depth, floating dust
 * that reacts to the cursor, and faint constellation threads between motes.
 * One rAF loop, one canvas — everything else is CSS.
 */
export function CinematicBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let stars: Star[] = [];
    let dust: Dust[] = [];
    let raf = 0;

    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 };
    let scrollY = window.scrollY;
    let targetScroll = scrollY;

    const build = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const starCount = Math.round(
        Math.min(260, Math.max(70, width * height / 7800))
      );
      stars = new Array(starCount).fill(0).map(() => {
        const depth = Math.random();
        return {
          x: Math.random() * width,
          y: Math.random() * height * 1.6,
          depth,
          r: 0.35 + depth * 1.25,
          phase: Math.random() * Math.PI * 2,
          speed: 0.4 + Math.random() * 1.1,
          warm: Math.random() > 0.82
        };
      });

      const dustCount = Math.round(Math.min(90, Math.max(26, width / 16)));
      dust = new Array(dustCount).fill(0).map(() => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.13,
        vy: -0.05 - Math.random() * 0.13,
        r: 0.7 + Math.random() * 1.7,
        a: 0.12 + Math.random() * 0.3
      }));
    };

    const onResize = () => build();
    const onMouse = (e: MouseEvent) => {
      mouse.tx = e.clientX;
      mouse.ty = e.clientY;
    };
    const onLeave = () => {
      mouse.tx = -9999;
      mouse.ty = -9999;
    };
    const onScroll = () => {
      targetScroll = window.scrollY;
    };
    const onTouch = (e: TouchEvent) => {
      if (e.touches[0]) {
        mouse.tx = e.touches[0].clientX;
        mouse.ty = e.touches[0].clientY;
      }
    };

    build();
    window.addEventListener('resize', onResize);
    window.addEventListener('mousemove', onMouse, { passive: true });
    window.addEventListener('mouseleave', onLeave);
    window.addEventListener('touchmove', onTouch, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    let t = 0;
    const render = () => {
      t += 0.0075;
      scrollY += (targetScroll - scrollY) * 0.08;
      if (mouse.tx > -9000) {
        mouse.x = mouse.x < -9000 ? mouse.tx : mouse.x + (mouse.tx - mouse.x) * 0.1;
        mouse.y = mouse.y < -9000 ? mouse.ty : mouse.y + (mouse.ty - mouse.y) * 0.1;
      } else {
        mouse.x = -9999;
        mouse.y = -9999;
      }

      ctx.clearRect(0, 0, width, height);

      // -------- stars (parallax by depth + scroll) --------
      const mx = mouse.x > -9000 ? mouse.x / width - 0.5 : 0;
      const my = mouse.y > -9000 ? mouse.y / height - 0.5 : 0;

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const par = 0.02 + s.depth * 0.11;
        let y = s.y - scrollY * par;
        const span = height * 1.6;
        y = (y % span + span) % span;
        const x = s.x + mx * (6 + s.depth * 26);
        const yy = y + my * (4 + s.depth * 16);
        if (yy < -10 || yy > height + 10) continue;

        const twinkle = 0.45 + Math.sin(t * s.speed * 2.2 + s.phase) * 0.42;
        const alpha = Math.max(0, (0.18 + s.depth * 0.62) * twinkle);
        ctx.beginPath();
        ctx.fillStyle = s.warm ?
        `rgba(201, 162, 95, ${alpha})` :
        `rgba(228, 233, 244, ${alpha})`;
        ctx.arc(x, yy, s.r, 0, Math.PI * 2);
        ctx.fill();

        if (s.depth > 0.86) {
          ctx.beginPath();
          ctx.fillStyle = s.warm ?
          `rgba(201, 162, 95, ${alpha * 0.09})` :
          `rgba(200, 214, 240, ${alpha * 0.09})`;
          ctx.arc(x, yy, s.r * 6, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // -------- dust + constellations --------
      for (let i = 0; i < dust.length; i++) {
        const d = dust[i];
        d.x += d.vx;
        d.y += d.vy;

        if (mouse.x > -9000) {
          const dx = d.x - mouse.x;
          const dy = d.y - mouse.y;
          const dist2 = dx * dx + dy * dy;
          if (dist2 < 20000 && dist2 > 0.01) {
            const dist = Math.sqrt(dist2);
            const push = (1 - dist / 141) * 1.5;
            d.x += dx / dist * push;
            d.y += dy / dist * push;
          }
        }

        if (d.y < -20) {
          d.y = height + 12;
          d.x = Math.random() * width;
        }
        if (d.x < -20) d.x = width + 12;
        if (d.x > width + 20) d.x = -12;

        ctx.beginPath();
        ctx.fillStyle = `rgba(242, 236, 225, ${d.a})`;
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.lineWidth = 0.5;
      for (let i = 0; i < dust.length; i++) {
        for (let j = i + 1; j < dust.length; j++) {
          const a = dust[i];
          const b = dust[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 13000) {
            const alpha = (1 - d2 / 13000) * 0.075;
            ctx.strokeStyle = `rgba(201, 162, 95, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMouse);
      window.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('touchmove', onTouch);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none"
      aria-hidden="true">
      
      {/* deep base */}
      <div className="absolute inset-0 bg-black" />
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_0%,rgba(24,26,33,0.9),rgba(0,0,0,1)_70%)]" />

      {/* slow ambient light bodies */}
      <div
        className="aurora"
        style={{
          width: '58vw',
          height: '58vw',
          left: '-14vw',
          top: '6vh',
          background:
          'radial-gradient(circle, rgba(117,144,182,0.14), rgba(0,0,0,0) 68%)',
          animation: 'drift-a 46s ease-in-out infinite'
        }} />
      
      <div
        className="aurora"
        style={{
          width: '52vw',
          height: '52vw',
          right: '-12vw',
          top: '38vh',
          background:
          'radial-gradient(circle, rgba(201,162,95,0.12), rgba(0,0,0,0) 68%)',
          animation: 'drift-b 62s ease-in-out infinite'
        }} />
      
      <div
        className="aurora"
        style={{
          width: '44vw',
          height: '44vw',
          left: '28vw',
          bottom: '-14vh',
          background:
          'radial-gradient(circle, rgba(242,236,225,0.055), rgba(0,0,0,0) 70%)',
          animation: 'drift-a 74s ease-in-out infinite reverse'
        }} />
      

      {/* light rays */}
      <div
        className="light-ray"
        style={{ left: '8%', ['--rot' as string]: '14deg', animationDelay: '0s' }} />
      
      <div
        className="light-ray"
        style={{
          right: '12%',
          ['--rot' as string]: '-11deg',
          animationDelay: '8s'
        }} />
      

      <canvas ref={canvasRef} className="absolute inset-0" />
    </div>);

}