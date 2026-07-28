import React from 'react';
import { Chapter, Prose, Pull } from '../Chapter';
import { RainLayer } from '../RainLayer';

export function ChapterWeight() {
  return (
    <div className="relative">
      <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_50%_50%,rgba(10,12,18,0.85),rgba(0,0,0,0.4))] pointer-events-none" />
      <RainLayer />
      <Chapter
        id="weight"
        index="Chapter Five"
        title="The Weight We Carry"
        epigraph="At some point, life stops being generous with easy days.">
        
        <Prose
          paragraphs={[
          'It happens to everyone, and it never announces itself politely. Dreams that felt inevitable start asking for more than you expected to give. Plans collapse for reasons that have nothing to do with you. People you assumed were permanent quietly become people you used to know. And confidence, which took years to build, can disappear in an afternoon.',
          'There are seasons where nothing dramatic goes wrong and everything is still hard. Where you are functioning, answering messages, showing up, doing the things — and carrying something heavy the entire time that you never quite find the words for. Those seasons are the loneliest, because they do not look like anything from the outside.',
          'And nobody prepares you for how ordinary it feels. There is no soundtrack for a bad year. Just mornings that take a little more effort than they should, and evenings where you are quietly relieved that the day is finally over.']
          } />
        

        <Pull className="text-cream/80">
          And yet — people keep walking.
        </Pull>

        <Prose
          paragraphs={[
          'That is the part I find genuinely remarkable. Not the recovery, not the comeback, not the moment things finally turn. Just the walking. The unglamorous decision, made again and again without an audience, to keep going for one more day and see what it holds.',
          'Resilience gets described like it is dramatic. It is not. Resilience is getting up when there is no good reason to. It is doing the small, boring, necessary thing when nothing feels like it matters. It is texting someone back. It is going to practice. It is finishing the assignment badly instead of not at all. It is choosing not to become bitter, which is much harder than it sounds.',
          'You have done that. Maybe more than most people know, because you have never been the type to make a performance out of struggling. There is a particular kind of strength in carrying something quietly and still being warm to the people around you. It costs something. Most people never notice the cost. I have.',
          'The hard chapters do not make sense while you are inside them. They only make sense in retrospect, when you realise that each one taught you something you could not have learned any other way — usually about your own capacity, which is always larger than you assume.']
          } />
        

        <Pull>
          <span className="text-gold/90">
            Every difficult chapter became another reason to keep going.
          </span>
        </Pull>

        <Prose
          paragraphs={[
          'Not because pain is noble. It is not. But because you survived it, and that survival is now part of your evidence. Every hard thing you have already outlasted is proof for the next one. You have a record. It is longer than you think.',
          'And the rain always stops. Not on schedule, not when you ask it to, but it stops. And then there is that first ordinary morning afterwards where the light is just light again, and you notice you can breathe properly, and nothing about it is dramatic. It is just quiet. It is just over.']
          } />
        
      </Chapter>
    </div>);

}