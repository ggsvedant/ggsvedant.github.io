import React, { ReactNode } from 'react';
import { Reveal, WordReveal } from './Reveal';

type ChapterProps = {
  id: string;
  index: string;
  title: string;
  /** A single line that sets the mood before the prose begins. */
  epigraph?: string;
  children: ReactNode;
  className?: string;
  align?: 'left' | 'center';
};

/**
 * Shared chapter frame: numbered label, cinematic title, hairline,
 * then the narrative itself with a lot of room to breathe.
 */
export function Chapter({
  id,
  index,
  title,
  epigraph,
  children,
  className = '',
  align = 'left'
}: ChapterProps) {
  return (
    <section
      id={id}
      data-chapter={title}
      className={`relative w-full py-[18vh] sm:py-[22vh] px-6 sm:px-10 ${className}`}>
      
      <div
        className={`relative mx-auto max-w-3xl ${
        align === 'center' ? 'text-center' : ''}`
        }>
        
        <Reveal>
          <p className="chapter-label text-[0.55rem] text-gold/70 mb-7">
            {index}
          </p>
        </Reveal>

        <WordReveal
          as="h2"
          text={title}
          stagger={120}
          className="font-serif font-light text-cream title-glow leading-[1.02] text-[2.6rem] sm:text-6xl md:text-7xl" />
        

        <Reveal delay={420}>
          <div
            className={`hairline mt-10 sm:mt-12 w-32 ${
            align === 'center' ? 'mx-auto' : ''}`
            } />
          
        </Reveal>

        {epigraph &&
        <Reveal delay={560}>
            <p className="font-serif italic font-light text-cream/55 text-xl sm:text-2xl mt-10 sm:mt-12 leading-relaxed">
              {epigraph}
            </p>
          </Reveal>
        }

        <div className="mt-14 sm:mt-20">{children}</div>
      </div>
    </section>);

}

type ProseProps = {
  paragraphs: string[];
  step?: number;
  className?: string;
};

/** Body narration — light, wide-leading, surfacing paragraph by paragraph. */
export function Prose({ paragraphs, step = 160, className = '' }: ProseProps) {
  return (
    <div className={`prose-cine ${className}`}>
      {paragraphs.map((p, i) =>
      <Reveal key={i} delay={i * step} threshold={0.1}>
          <p className="font-sans font-light text-[1.02rem] sm:text-[1.14rem] leading-[2.05] text-cream/70">
            {p}
          </p>
        </Reveal>
      )}
    </div>);

}

type PullProps = {
  children: ReactNode;
  className?: string;
};

/** A held beat — one sentence, larger, with silence around it. */
export function Pull({ children, className = '' }: PullProps) {
  return (
    <Reveal slow threshold={0.25}>
      <p
        className={`font-serif font-light text-cream/90 text-2xl sm:text-3xl md:text-4xl leading-[1.55] my-16 sm:my-24 ${className}`}>
        
        {children}
      </p>
    </Reveal>);

}