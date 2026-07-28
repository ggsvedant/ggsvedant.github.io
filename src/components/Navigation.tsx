import React, { useEffect, useState } from 'react';

export type NavSection = {id: string;label: string;};

type NavigationProps = {
  sections: NavSection[];
  visible: boolean;
};

/**
 * Scroll progress hairline across the top, plus the floating chapter dots
 * that track where you are in the film.
 */
export function Navigation({ sections, visible }: NavigationProps) {
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState(sections[0]?.id ?? '');

  useEffect(() => {
    let raf = 0;
    let ticking = false;

    const update = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      ticking = false;
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveId(id);
          });
        },
        { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
      );
      io.observe(el);
      observers.push(io);
    });
    return () => observers.forEach((io) => io.disconnect());
  }, [sections]);

  const activeIndex = Math.max(
    0,
    sections.findIndex((s) => s.id === activeId)
  );

  return (
    <>
      {/* top progress hairline */}
      <div
        className={`fixed top-0 left-0 right-0 z-50 h-px bg-white/5 transition-opacity duration-1000 ${
        visible ? 'opacity-100' : 'opacity-0'}`
        }
        aria-hidden="true">
        
        <div
          className="h-full bg-gradient-to-r from-gold/30 via-gold to-gold/30 origin-left"
          style={{
            transform: `scaleX(${progress})`,
            transition: 'transform 240ms linear',
            boxShadow: '0 0 14px rgba(201,162,95,0.55)'
          }} />
        
      </div>

      {/* chapter dots */}
      <nav
        aria-label="Chapters"
        className={`fixed right-4 sm:right-7 top-1/2 -translate-y-1/2 z-50 hidden sm:flex flex-col items-end gap-4 transition-opacity duration-[1600ms] ${
        visible ? 'opacity-100' : 'opacity-0 pointer-events-none'}`
        }>
        
        {sections.map((s) => {
          const active = s.id === activeId;
          return (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="group flex items-center gap-3"
              aria-current={active ? 'true' : undefined}>
              
              <span
                className={`chapter-label text-[0.5rem] whitespace-nowrap transition-all duration-700 ${
                active ?
                'text-cream/70 opacity-100' :
                'text-muted/70 opacity-0 group-hover:opacity-100'}`
                }>
                
                {s.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-700 ${
                active ?
                'w-[7px] h-[7px] bg-gold' :
                'w-[5px] h-[5px] bg-cream/25 group-hover:bg-cream/60'}`
                }
                style={
                active ?
                { boxShadow: '0 0 12px rgba(201,162,95,0.9)' } :
                undefined
                } />
              
            </a>);

        })}
      </nav>

      {/* section counter */}
      <div
        className={`fixed bottom-6 left-6 z-50 hidden md:block transition-opacity duration-[1600ms] ${
        visible ? 'opacity-100' : 'opacity-0'}`
        }
        aria-hidden="true">
        
        <p className="chapter-label text-[0.5rem] text-muted/60">
          {String(activeIndex + 1).padStart(2, '0')}{' '}
          <span className="text-muted/30">/</span>{' '}
          {String(sections.length).padStart(2, '0')}
        </p>
      </div>
    </>);

}