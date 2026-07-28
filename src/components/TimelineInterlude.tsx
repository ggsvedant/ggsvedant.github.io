import React, { useEffect, useRef, useState } from 'react';
import { Reveal, WordReveal } from './Reveal';

type Node = {
  label: string;
  title: string;
  body: string;
};

const NODES: Node[] = [
{
  label: 'Beginning',
  title: 'A small, complete world',
  body: 'Short days, long afternoons, and absolutely no idea that any of it was going to matter later.'
},
{
  label: 'Growth',
  title: 'Learning the hard way',
  body: 'Failures that felt final at the time, and turned out to be the only real teachers in the room.'
},
{
  label: 'Dreams',
  title: 'Wanting something specific',
  body: 'The moment the future stopped being a vague shape and became a thing you could actually name.'
},
{
  label: 'Today',
  title: 'Standing here',
  body: 'Older, steadier, still curious. Carrying more than before and complaining about it less.'
},
{
  label: 'Tomorrow',
  title: 'Still unwritten',
  body: 'The best part: none of it has happened yet, and all of it is still available to you.'
}];


/** Vertical timeline with a glowing line that draws itself as you pass through. */
export function TimelineInterlude() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    let ticking = false;

    const update = () => {
      const el = sectionRef.current;
      ticking = false;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.85;
      const end = -rect.height + vh * 0.35;
      const total = start - end;
      const p = total > 0 ? (start - rect.top) / total : 0;
      setProgress(Math.max(0, Math.min(1, p)));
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

  return (
    <section
      id="timeline"
      ref={sectionRef}
      className="relative w-full py-[18vh] sm:py-[22vh] px-6 sm:px-10">
      
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <p className="chapter-label text-[0.55rem] text-gold/70 mb-7">
            Interlude
          </p>
        </Reveal>
        <WordReveal
          as="h2"
          text="The Line We Walk"
          stagger={120}
          className="font-serif font-light text-cream title-glow leading-[1.02] text-[2.6rem] sm:text-6xl md:text-7xl" />
        
        <Reveal delay={420}>
          <div className="hairline mt-10 sm:mt-12 w-32" />
        </Reveal>

        <div className="relative mt-20 sm:mt-24 pl-10 sm:pl-16">
          {/* track */}
          <div className="absolute left-[7px] sm:left-[11px] top-2 bottom-2 w-px bg-white/8" />
          {/* glowing draw */}
          <div
            className="absolute left-[7px] sm:left-[11px] top-2 w-px origin-top bg-gradient-to-b from-gold/80 via-gold/50 to-gold/10"
            style={{
              height: 'calc(100% - 1rem)',
              transform: `scaleY(${progress})`,
              boxShadow: '0 0 16px rgba(201,162,95,0.55)',
              transition: 'transform 180ms linear'
            }} />
          

          <ol className="space-y-24 sm:space-y-32">
            {NODES.map((node, i) => {
              const nodeAt = (i + 0.35) / NODES.length;
              const lit = progress >= nodeAt;
              return (
                <li key={node.label} className="relative">
                  <span
                    className="absolute -left-10 sm:-left-16 top-2 block rounded-full transition-all duration-[900ms]"
                    style={{
                      width: lit ? 13 : 9,
                      height: lit ? 13 : 9,
                      marginLeft: lit ? 1 : 3,
                      background: lit ? 'rgba(201,162,95,1)' : 'rgba(242,236,225,0.2)',
                      boxShadow: lit ?
                      '0 0 20px rgba(201,162,95,0.85)' :
                      'none'
                    }}
                    aria-hidden="true" />
                  
                  <Reveal delay={80} threshold={0.2}>
                    <div
                      className={`transition-all duration-[1400ms] ${
                      lit ? 'opacity-100' : 'opacity-45'}`
                      }>
                      
                      <p className="chapter-label text-[0.5rem] text-gold/70">
                        {node.label}
                      </p>
                      <h3 className="mt-4 font-serif font-light text-3xl sm:text-4xl text-cream/90">
                        {node.title}
                      </h3>
                      <p className="mt-4 font-sans font-light text-[0.95rem] leading-[1.95] text-cream/50 max-w-xl">
                        {node.body}
                      </p>
                    </div>
                  </Reveal>
                </li>);

            })}
          </ol>
        </div>
      </div>
    </section>);

}