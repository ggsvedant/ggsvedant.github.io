import React, { useEffect, useRef, useState } from 'react';

/**
 * Opening frame. Massive title, tiny depth from the cursor, and an
 * invitation to keep walking forward.
 */
export function Hero() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLDivElement>(null);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setEntered(true), 120);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    let raf = 0;
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };

    const onMove = (e: MouseEvent) => {
      target.x = e.clientX / window.innerWidth - 0.5;
      target.y = e.clientY / window.innerHeight - 0.5;
    };

    const loop = () => {
      current.x += (target.x - current.x) * 0.055;
      current.y += (target.y - current.y) * 0.055;
      if (titleRef.current) {
        titleRef.current.style.transform = `translate3d(${
        current.x * -22}px, ${
        current.y * -12}px, 0)`;
      }
      if (subRef.current) {
        subRef.current.style.transform = `translate3d(${current.x * -10}px, ${
        current.y * -6}px, 0)`;

      }
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      id="hero"
      ref={wrapRef}
      className="relative min-h-[100svh] w-full flex flex-col items-center justify-center px-6 text-center">
      
      <div
        className={`transition-all duration-[2600ms] ease-out ${
        entered ? 'opacity-100 blur-0' : 'opacity-0 blur-xl'}`
        }>
        
        <p
          className="chapter-label text-[0.55rem] sm:text-[0.62rem] text-muted/70 mb-10 sm:mb-14"
          style={{ transitionDelay: '200ms' }}>
          
          An interactive memory
        </p>

        <h1
          ref={titleRef}
          className="font-serif font-light text-cream title-glow leading-[0.95] text-[15vw] sm:text-[12vw] md:text-[9.5vw] lg:text-[8.5rem] tracking-[0.02em]">
          
          STILL HERE<span className="text-gold">.</span>
        </h1>

        <div ref={subRef} className="mt-10 sm:mt-14 space-y-5">
          <div className="mx-auto hairline w-40 sm:w-56 opacity-70" />
          <p className="font-serif italic font-light text-cream/70 text-xl sm:text-2xl">
            For Vedant.
          </p>
          <p className="chapter-label text-[0.55rem] sm:text-[0.62rem] text-gold/75">
            Happy Birthday
          </p>
        </div>
      </div>

      <div
        className={`absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 transition-opacity duration-[3000ms] delay-[1200ms] ${
        entered ? 'opacity-100' : 'opacity-0'}`
        }>
        
        <span className="chapter-label text-[0.5rem] text-muted/60">
          Scroll slowly
        </span>
        <span className="block w-px h-16 bg-gradient-to-b from-cream/40 to-transparent" />
      </div>
    </section>);

}