import React from 'react';
import { Chapter, Prose, Pull } from '../Chapter';
import { Reveal } from '../Reveal';

const STAYED = [
{
  title: 'Family',
  line: 'The people who saw every unfinished version of you and never once asked you to be further along than you were.'
},
{
  title: 'Friends',
  line: 'The ones who show up without being invited, who argue about nothing for an hour, who make a normal evening feel like something worth remembering.'
},
{
  title: 'Flora',
  line: 'The person who turns an ordinary day into something you want to tell someone about. That is not a small thing. That is most of what a good life is made of.'
}];


export function ChapterPeople() {
  return (
    <Chapter
      id="people"
      index="Chapter Six"
      title="People Who Stay"
      epigraph="Friendship is not measured in years. It is measured in presence.">
      
      <Prose
        paragraphs={[
        'You can know someone for a decade and never really be there for them. You can know someone for two years and be the first person they think to call. Time is a terrible unit of measurement for love. Presence is a better one.',
        'The real test is never the big occasion. Anyone can show up for a celebration. The test is the ordinary Tuesday, the unanswered mood, the version of you that is not fun to be around. The people who stay through that are the ones who actually count, and there are never as many of them as we hope. That is fine. There are never supposed to be.']
        } />
      

      <Pull>
        Love is not measured by grand moments.
        <br />
        <span className="text-gold/90">It is measured by who remains.</span>
      </Pull>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-16 sm:my-20">
        {STAYED.map((item, i) =>
        <Reveal key={item.title} delay={i * 200} threshold={0.15}>
            <div className="relative h-full pl-6 border-l border-white/10 transition-colors duration-700 hover:border-gold/40 group">
              <span
              className="absolute -left-[3px] top-1 w-[5px] h-[5px] rounded-full bg-gold/70 transition-all duration-700 group-hover:bg-gold"
              style={{ boxShadow: '0 0 10px rgba(201,162,95,0.6)' }} />
            
              <h3 className="font-serif font-light text-2xl text-cream/90">
                {item.title}
              </h3>
              <p className="mt-4 font-sans font-light text-[0.92rem] leading-[1.95] text-cream/50">
                {item.line}
              </p>
            </div>
          </Reveal>
        )}
      </div>

      <Prose
        paragraphs={[
        'What I have always respected about you is that you are the same person in every room. You do not perform for people. You do not manage your image. You are just there — actually there — and anyone who has been on the receiving end of that knows how rare it is.',
        'Real friendship has a particular texture. It is being able to sit in silence without needing to fill it. It is laughing at something so specific and so stupid that explaining it to anyone else would ruin it. It is knowing when not to ask, and knowing when to ask twice. It is the total absence of pretending.',
        'And it survives distance. That is the thing people get wrong about it. Weeks can pass, months can pass, life gets loud and everyone gets busy, and then one conversation puts everything back exactly where it was. Nothing needs rebuilding. It was never taken apart.',
        'The people who stay are not the ones who promise to. They are just the ones who quietly keep choosing you, over and over, without ever making an announcement out of it. And you have been that person for other people more often than you probably realise. That is not luck. That is character.',
        'One day, a long time from now, you will look back and the names will have thinned out into a short, permanent list. Everything else will have been weather. That list is the actual measure of a life.']
        } />
      
    </Chapter>);

}