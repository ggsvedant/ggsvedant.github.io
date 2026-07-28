import React from 'react';
import { Chapter, Prose, Pull } from '../Chapter';

export function ChapterBeginning() {
  return (
    <Chapter
      id="beginning"
      index="Chapter One"
      title="The Beginning"
      epigraph="Nobody tells us we're living the days we'll someday miss.">
      
      <Prose
        paragraphs={[
        'They simply happen. Quietly. There is no music underneath them, no camera pulling back, nobody standing at the edge of the afternoon telling us to pay attention. A door opens. Someone says something completely ordinary. And years later, that ordinary thing is the part we can still hear perfectly.',
        'Childhood is strange that way. It is the only chapter of our lives we experience without knowing it is a chapter. We are not building anything. We are not becoming anyone. We are just alive, in the loudest and simplest way a person can be, and we assume it will stay that way because we have never known it to end.',
        'Back then, time was not measured in deadlines. It was measured in seasons, in the length of a shadow on a wall, in how long you could stay outside before someone called you home. A single day could hold an entire lifetime. You could be bored at noon and unstoppable by evening. Nothing had consequences yet, so everything felt possible.',
        'Our worlds were small. A street. A staircase. A few rooms. A handful of people whose names we did not have to remember because they were simply always there. And somehow, that small world felt complete. We were not waiting for a bigger one. We had not yet learned that there was a bigger one.']
        } />
      

      <Pull>
        One afternoon becomes a memory.
        <br />
        One laugh becomes impossible to recreate.
        <br />
        <span className="text-gold/90">
          One ordinary day slowly becomes priceless.
        </span>
      </Pull>

      <Prose
        paragraphs={[
        'What no one warns you about is the quietness of the change. There is no last day of childhood. Nobody hands you a note. There is only a slow, generous fade, where the games stop being interesting and the questions start getting heavier and one morning you notice you have been carrying something for a while without remembering when you picked it up.',
        'And still, the beginning never really disappears. It stays underneath everything. It is in the way a person laughs when they finally stop performing. It is in the way someone still gets excited about a small thing, even now, even after everything. Those are the parts of us that were built early, and they are the parts that last the longest.',
        'This chapter is not about a specific memory. It is about the fact that they existed at all. That there were years where you did not have to be impressive. Where being yourself was not a strategy. Where the future was a rumour and the present was the entire world.',
        'We were living inside something beautiful and we did not know it. Maybe that is the whole point. Maybe that is why it was beautiful.']
        } />
      
    </Chapter>);

}