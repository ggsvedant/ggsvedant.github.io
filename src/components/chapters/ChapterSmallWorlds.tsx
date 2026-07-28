import React from 'react';
import { Chapter, Prose } from '../Chapter';
import { Reveal } from '../Reveal';

type Card = {
  glyph: string;
  title: string;
  line: string;
};

const CARDS: Card[] = [
{
  glyph: '🏐',
  title: 'Volleyball',
  line: 'The specific joy of a court, a whistle, and six people who trust each other for two hours.'
},
{
  glyph: '📺',
  title: 'Stranger Things',
  line: 'Kids in a small town choosing each other over the dark. It was never really about the monster.'
},
{
  glyph: '❤️',
  title: 'Flora',
  line: 'The person who makes the ordinary hours worth reporting back on.'
},
{
  glyph: '👨‍👩‍👦',
  title: 'Family',
  line: 'The quiet architecture underneath everything. Always there, rarely thanked enough.'
},
{
  glyph: '👥',
  title: 'Friends',
  line: 'The chosen ones. The chaos. The people who know which stories not to tell.'
},
{
  glyph: '🌌',
  title: 'Quiet nights',
  line: 'When the noise finally stops and the world feels like it belongs to you again.'
}];


export function ChapterSmallWorlds() {
  return (
    <Chapter
      id="worlds"
      index="Chapter Four"
      title="Small Worlds"
      epigraph="Tell me what someone loves and I can tell you almost everything about them.">
      
      <Prose
        paragraphs={[
        'Not what they want. Not what they are working toward. What they love — the things they return to without being asked, the things that make an ordinary evening feel like it was worth staying awake for. Those are the honest parts of a person.',
        'These are yours. Not achievements, not plans, just the small worlds you disappear into and come back from slightly lighter.']
        } />
      

      <div className="mt-16 sm:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {CARDS.map((card, i) =>
        <Reveal key={card.title} delay={i * 130} threshold={0.12}>
            <article
            className="glass floaty group rounded-2xl p-7 h-full min-h-[13rem] flex flex-col justify-between"
            style={{
              ['--dur' as string]: `${8 + i % 3 * 1.7}s`,
              ['--delay' as string]: `${i * 0.6}s`
            }}>
            
              <span
              className="text-3xl transition-transform duration-700 group-hover:scale-110"
              aria-hidden="true">
              
                {card.glyph}
              </span>
              <div className="mt-8">
                <h3 className="font-serif font-light text-2xl text-cream/90 transition-colors duration-700 group-hover:text-gold/90">
                  {card.title}
                </h3>
                <p className="mt-3 font-sans font-light text-[0.9rem] leading-[1.85] text-cream/50">
                  {card.line}
                </p>
              </div>
              <div
              className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-[1200ms]"
              style={{
                background:
                'radial-gradient(60% 60% at 50% 0%, rgba(201,162,95,0.10), rgba(0,0,0,0) 70%)'
              }} />
            
            </article>
          </Reveal>
        )}
      </div>

      <div className="mt-20 sm:mt-24">
        <Prose
          paragraphs={[
          'None of these will end up on a résumé. That is exactly why they matter. A life is not measured by the things that impress strangers; it is measured by what you would still choose on a night when nothing is required of you.',
          'And the strange thing about the things we love is that they love us back, in their own way. They give us somewhere to put the parts of ourselves that have nowhere else to go.']
          } />
        
      </div>
    </Chapter>);

}