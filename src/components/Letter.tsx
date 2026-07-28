import React from 'react';
import { Reveal, WordReveal } from './Reveal';

const LETTER: string[] = [
'I have started this letter four separate times.',
'The problem with writing something for a person you actually know is that all the good words have already been used by people who did not mean them. Every phrase I reach for sounds like a card someone bought at the last minute. So I am going to avoid the beautiful ones and just tell you the truth slowly, and hope that lands better than something clever would have.',
'Thank you.',
'That is the first thing, and honestly it could be the entire letter. Thank you for the years. Thank you for the hundreds of unremarkable hours that turned out to be the ones I remember most clearly. Thank you for every conversation that did not need to happen and happened anyway.',
'Thank you for the times you showed up without being asked. Those count more than you know. People talk a lot about loyalty, but almost nobody practises the boring version of it — the version where you are simply present, repeatedly, without any occasion to justify it. You have always been good at the boring version. It is the only one that matters.',
'There is a difference between liking someone and respecting them. Liking is easy and often accidental. Respect has to be earned in small increments, usually when nobody is looking, and it can be lost in a single afternoon. I have watched you handle things I know were heavier than you let on. I have watched you stay decent in situations that would have justified being anything but.',
'That is where the respect comes from. Not the achievements. The conduct.',
'I want to say I am proud of you, and I want to be careful about how I say it, because pride can sound condescending when it is not meant that way. So let me be precise: I am proud of the way you have grown without becoming hard. A lot of people toughen up by shutting down. You did not do that. You got stronger and stayed warm, and that combination is genuinely rare.',
'We are at the age where time starts behaving strangely. Years used to be long. Now they arrive in a group, all at once, and you look up and it has been three of them since something you still describe as recent. I do not think anyone ever gets used to that.',
'Which is why I wanted to write this down instead of saying it.',
'Because spoken words evaporate. You say something important on a Tuesday and by Thursday it is a vague feeling. But writing holds still. This will say the same thing in ten years that it says today, and I want a version of this to exist that time cannot edit.',
'I remember things you have completely forgotten. That is one of the quiet privileges of knowing someone for a long time — you become a custodian of the parts of them they misplaced. Small things. The way you talked about something you cared about before you learned to be casual about it. A specific laugh. A day that meant nothing at the time.',
'I am keeping those. You do not have to do anything about it. Just know that somewhere outside of you, there is a record of who you were, held carefully by someone who liked that person very much.',
'About the future — I do not have advice. Everybody your age is drowning in advice and almost none of it is calibrated for an actual human being. So instead, just two observations.',
'The first: you are further along than you feel. You are measuring yourself against a standard you invented during a bad week, and it is not accurate. From out here, you look like someone doing this thoughtfully.',
'The second: keep the parts of yourself that are not useful. The curiosity that leads nowhere. The interests that will never earn anything. The enthusiasm that is slightly too much for the occasion. Those things are not decoration — they are the actual person. Everything else is logistics.',
'I hope the next years are kind to you. Not easy, because easy years make dull people, and you deserve a more interesting story than that. But kind. I hope the hard chapters arrive with enough space between them. I hope you get the specific things you want and not just the general ones.',
'I hope you end up somewhere you did not expect and find it suits you.',
'I hope you keep the people who stayed, and that they keep you.',
'And I hope that on some ordinary evening years from now, in the middle of a life I cannot picture yet, you get a strange, warm moment of realising that things worked out in a way you did not see coming.',
'That is all I want for you. Not success. That.',
'Whatever happens, whatever changes, whatever version of yourself you end up becoming — I will have been glad to be here for this part of it. The unremarkable part. The part before anything was decided.'];


/**
 * The letter. The centre of the whole film — everything before it is context,
 * everything after it is the exhale.
 */
export function Letter() {
  return (
    <section
      id="letter"
      className="relative w-full py-[18vh] sm:py-[22vh] px-6 sm:px-10">
      
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
          'radial-gradient(60% 45% at 50% 30%, rgba(201,162,95,0.07), rgba(0,0,0,0) 70%)'
        }} />
      

      <div className="relative mx-auto max-w-2xl">
        <Reveal>
          <p className="chapter-label text-[0.55rem] text-gold/70 mb-7">
            The Letter
          </p>
        </Reveal>

        <WordReveal
          as="h2"
          text="Something I wanted written down"
          stagger={110}
          className="font-serif font-light text-cream title-glow leading-[1.05] text-[2.3rem] sm:text-5xl md:text-6xl" />
        

        <Reveal delay={420}>
          <div className="hairline mt-10 sm:mt-12 w-32" />
        </Reveal>

        <Reveal delay={560}>
          <p className="font-hand text-4xl sm:text-5xl text-cream/90 mt-16 sm:mt-20 gold-glow">
            Vedant,
          </p>
        </Reveal>

        <div className="mt-12 sm:mt-16 space-y-9 sm:space-y-11">
          {LETTER.map((para, i) => {
            const isBeat = para.length < 70;
            return (
              <Reveal key={i} delay={40} threshold={0.1}>
                <p
                  className={
                  isBeat ?
                  'font-serif italic font-light text-cream/85 text-2xl sm:text-3xl leading-[1.6] py-4' :
                  'font-serif font-light text-cream/70 text-[1.22rem] sm:text-[1.35rem] leading-[1.95]'
                  }>
                  
                  {para}
                </p>
              </Reveal>);

          })}
        </div>

        <Reveal delay={200} slow threshold={0.25}>
          <p className="font-hand text-4xl sm:text-5xl md:text-6xl text-gold/90 gold-glow mt-20 sm:mt-28 leading-[1.35]">
            I&rsquo;m glad the world got a Vedant.
          </p>
        </Reveal>

        <Reveal delay={400} threshold={0.3}>
          <div className="mt-16 flex items-center gap-5">
            <span className="hairline w-16" />
            <p className="chapter-label text-[0.5rem] text-muted/70">
              July 29
            </p>
          </div>
        </Reveal>
      </div>
    </section>);

}