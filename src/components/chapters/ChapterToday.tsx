import React from 'react';
import { Chapter, Prose, Pull } from '../Chapter';

export function ChapterToday() {
  return (
    <Chapter
      id="today"
      index="Chapter Seven"
      title="The Shape of Today"
      epigraph="So — today. July 29. Another year around a very old star.">
      
      <Prose
        paragraphs={[
        'I want to say something about how much you have grown, and I want to say it properly, because the usual way people say it is lazy. They point at results. Grades, wins, plans, the visible things. Those are the easiest to talk about and the least interesting.',
        'What has actually changed about you is your character, and that is a much harder thing to build. You have become patient in situations where patience is not the obvious choice. You have become someone who listens all the way to the end of a sentence. You have become steadier, and steadiness in a person your age is genuinely uncommon.']
        } />
      

      <Pull>
        The person you are becoming will always matter more than anything you
        will ever own.
      </Pull>

      <Prose
        paragraphs={[
        'You are kind in a way that does not ask for credit — which is the only version of kindness that means anything. You are curious about things that will never make you money, and you keep that curiosity anyway, which tells me you are still fully alive in there. You are loyal in a way that has cost you something at least once, and you stayed loyal regardless.',
        'You still get excited. That deserves its own sentence, because most people lose it. Somewhere in the middle of growing up, a lot of people decide that enthusiasm is embarrassing and they trade it for a permanent, protective coolness. You did not do that. You still get properly, visibly invested in the things you love, and it is one of the best things about you.',
        'And you are hopeful. Not naively — you have seen enough not to be naive. Hopeful in the harder way, the way that requires a decision. You know how things can go and you still expect something good. That is not innocence. That is a choice you keep making.',
        'If I could get you to believe one thing today, it would be this: you are further along than you think you are. The measuring stick you use for yourself is not calibrated correctly. It never is, for anyone. You are comparing your inside to everyone else\u2019s outside, and it is not a fair fight.',
        'From out here, from where the rest of us stand, you look like someone who is doing this well. Not perfectly. Nobody does it perfectly. But well — thoughtfully, decently, with an intact heart. That is the whole assignment.',
        'So today is not really about the number. It is just a good excuse to say something out loud that is true on every other day of the year too.']
        } />
      
    </Chapter>);

}