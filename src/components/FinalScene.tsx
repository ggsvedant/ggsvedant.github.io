import React from 'react';
import { DeepStars } from './DeepStars';
import { Visualizer } from './Visualizer';
import { Reveal } from './Reveal';

/** Almost empty. Just stars, a silent score, and the last thing worth saying. */
export function FinalScene() {
  return (
    <section
      id="final"
      className="relative w-full min-h-[130vh] flex flex-col items-center justify-center px-6 text-center overflow-hidden">
      
      <DeepStars density={1.6} />
      <div className="absolute inset-0 bg-[radial-gradient(65%_50%_at_50%_50%,rgba(0,0,0,0)_20%,rgba(0,0,0,0.7)_100%)] pointer-events-none" />

      <div className="relative z-10 max-w-3xl w-full">
        <Reveal slow threshold={0.2}>
          <p className="font-serif font-light text-cream/85 text-2xl sm:text-4xl md:text-5xl leading-[1.5]">
            No matter how much life changes&hellip;
          </p>
        </Reveal>

        <Reveal slow delay={900} threshold={0.2}>
          <p className="font-serif font-light text-cream/85 text-2xl sm:text-4xl md:text-5xl leading-[1.5] mt-10 sm:mt-14">
            some people remain unforgettable.
          </p>
        </Reveal>

        <Reveal delay={1800} threshold={0.2}>
          <div className="mt-24 sm:mt-32 opacity-70">
            <Visualizer />
          </div>
        </Reveal>

        <Reveal slow delay={2400} threshold={0.2}>
          <p className="font-serif font-light text-gold/90 gold-glow text-3xl sm:text-5xl md:text-6xl mt-24 sm:mt-32 leading-[1.3]">
            Happy Birthday, Vedant.
          </p>
        </Reveal>

        <Reveal delay={3200} threshold={0.2}>
          <p className="chapter-label text-[0.55rem] text-muted/70 mt-10">
            July 29
          </p>
        </Reveal>
      </div>
    </section>);

}