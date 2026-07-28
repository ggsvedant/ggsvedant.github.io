import React from 'react';
import { Chapter, Prose, Pull } from '../Chapter';
import { DeepStars } from '../DeepStars';
import { Reveal } from '../Reveal';

const OPEN = [
'There are still places you haven\u2019t seen.',
'Dreams you haven\u2019t built.',
'People you haven\u2019t inspired.',
'Stories still waiting.'];


export function ChapterTomorrow() {
  return (
    <div className="relative">
      <DeepStars density={1.25} />
      <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_40%,rgba(18,22,34,0.55),rgba(0,0,0,0.75))] pointer-events-none" />
      <Chapter
        id="tomorrow"
        index="Chapter Eight"
        title="A Sky Full of Tomorrows"
        epigraph="Here is the part nobody says clearly enough: most of your life has not happened yet.">
        
        <Prose
          paragraphs={[
          'Not the good parts, not the hard parts, not the people. Somewhere out there is a city you have not walked through yet, a room you have not sat in, a conversation that will change how you think about something you are currently certain about. It already exists. You simply have not arrived at it.',
          'That is what tomorrow actually is. Not a plan. Not a deadline. An unexplored place, enormous and quiet, waiting to be walked into.']
          } />
        

        <div className="my-20 sm:my-28 space-y-10 sm:space-y-14">
          {OPEN.map((line, i) =>
          <Reveal key={line} delay={i * 320} slow threshold={0.2}>
              <p className="font-serif font-light text-cream/85 text-3xl sm:text-4xl md:text-5xl leading-[1.35]">
                {line}
              </p>
            </Reveal>
          )}
        </div>

        <Prose
          paragraphs={[
          'There are versions of you that have not been discovered yet. That is not a metaphor. The person you will be at thirty is currently unavailable to you — he has knowledge you have not earned, calm you have not learned, and a sense of humour built from jokes that have not been made yet. You will meet him eventually. I think you will like him.',
          'There will be new mistakes, and they will be better mistakes than the old ones, because they will come from trying bigger things. There will be new people who become permanent so quietly that you will not notice it happening. There will be a night, some ordinary night years from now, where you laugh so hard about something so stupid that you will still be thinking about it in the morning.',
          'And there will be hard chapters again. I am not going to pretend otherwise. But you already know the shape of those, and you already know that you outlast them. You have the record. You keep the record.',
          'Do not spend too much of it planning. The best parts of anyone\u2019s life were unscheduled. Leave room for the unplanned things — they are usually the ones you end up building a personality out of.']
          } />
        

        <Pull className="text-center">
          <span className="text-gold/90">Keep going.</span>
          <br />
          <span className="text-cream/60 text-2xl sm:text-3xl">
            The sky is genuinely enormous and almost none of it has been used.
          </span>
        </Pull>
      </Chapter>
    </div>);

}