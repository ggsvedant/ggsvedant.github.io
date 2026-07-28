import React, { useEffect, useState } from 'react';
import { ParticleText } from './ParticleText';
import { Reveal, useInView } from './Reveal';

const MONOLOGUE: {text: string;pause: 'short' | 'long';accent?: boolean;}[] =
[
{ text: 'Some people change our lives loudly.', pause: 'long' },
{ text: 'Others change them quietly.', pause: 'short' },
{ text: 'They never ask to be remembered.', pause: 'short' },
{ text: 'Yet somehow\u2026', pause: 'long' },
{ text: 'they become impossible to forget.', pause: 'long', accent: true },
{ text: 'Happy Birthday.', pause: 'short' },
{ text: 'Vedant.', pause: 'short', accent: true },
{ text: 'Thank you\u2026', pause: 'short' },
{ text: 'for still being here.', pause: 'long', accent: true }];


/**
 * The credits. Lines arrive one at a time with real silence between them,
 * the dust gathers into the title once more, and then the screen lets go.
 */
export function EndingSequence() {
  return (
    <section
      id="ending"
      className="relative w-full px-6 sm:px-10 pt-[16vh] pb-0">
      
      <div className="mx-auto max-w-3xl text-center">
        {MONOLOGUE.map((line, i) =>
        <div
          key={i}
          className={line.pause === 'long' ? 'py-[16vh]' : 'py-[9vh]'}>
          
            <Reveal slow threshold={0.35}>
              <p
              className={`font-serif font-light leading-[1.45] ${
              line.accent ?
              'text-gold/90 gold-glow text-3xl sm:text-5xl md:text-6xl' :
              'text-cream/80 text-2xl sm:text-4xl md:text-5xl'}`
              }>
              
                {line.text}
              </p>
            </Reveal>
          </div>
        )}
      </div>

      <TitleReformation />
      <Blackout />
    </section>);

}

/** The dust gathers one last time and spells the title, then lets it go. */
function TitleReformation() {
  const [ref, inView] = useInView<HTMLDivElement>(0.45);
  const [dissolve, setDissolve] = useState(false);

  useEffect(() => {
    if (!inView) return;
    const t = window.setTimeout(() => setDissolve(true), 6500);
    return () => window.clearTimeout(t);
  }, [inView]);

  return (
    <div
      ref={ref}
      className="relative h-[100svh] w-full flex items-center justify-center">
      
      <ParticleText
        text="STILL HERE."
        active={inView}
        dissolve={dissolve}
        className="w-full h-full max-w-5xl mx-auto"
        scale={0.115}
        letterSpacing={0.1} />
      
    </div>);

}

/** Black screen. A cursor. One last line. */
function Blackout() {
  const [ref, inView] = useInView<HTMLDivElement>(0.4);
  const [showLine, setShowLine] = useState(false);

  useEffect(() => {
    if (!inView) return;
    const t = window.setTimeout(() => setShowLine(true), 2600);
    return () => window.clearTimeout(t);
  }, [inView]);

  return (
    <div
      ref={ref}
      className="relative h-[100svh] w-full flex items-center justify-center bg-black">
      
      <div className="absolute inset-0 bg-black" />
      <div className="relative z-10 flex items-center gap-3 px-6">
        <span
          className="cursor-blink block w-[9px] h-[20px] sm:h-[24px] bg-cream/70"
          aria-hidden="true" />
        
        <p
          className={`font-sans font-light text-sm sm:text-base tracking-[0.28em] uppercase text-cream/55 transition-all duration-[2600ms] ${
          showLine ? 'opacity-100 blur-0' : 'opacity-0 blur-md'}`
          }>
          
          The story continues&hellip;
        </p>
      </div>
    </div>);

}