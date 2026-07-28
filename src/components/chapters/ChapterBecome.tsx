import React from 'react';
import { Chapter, Prose, Pull } from '../Chapter';

export function ChapterBecome() {
  return (
    <Chapter
      id="become"
      index="Chapter Three"
      title="The People We Become"
      epigraph="No one is built from big moments. We are assembled out of thousands of small ones.">
      
      <Prose
        paragraphs={[
        'A sentence someone said to you when you were fourteen. A song you played so many times it stopped being a song and became a season. A conversation you have completely forgotten that still, somehow, changed the way you speak to people. None of it looked important while it was happening. All of it stayed.',
        'We like to imagine that identity is a decision — that at some point you sit down and choose who you are going to be. It never works like that. You are the sum of the people who were kind to you and the people who were not. The rooms you sat in. The things you laughed at when you were supposed to be serious. The late nights that had no purpose and ended up mattering more than the days that did.']
        } />
      

      <Pull>
        The jokes nobody else would understand.
        <br />
        The victories nobody else celebrated.
        <br />
        <span className="text-cream/50">The losses nobody else noticed.</span>
      </Pull>

      <Prose
        paragraphs={[
        'That last one deserves a pause. Everyone has a private ledger of things that went wrong quietly — the disappointments that were never big enough to explain to anyone, the days that simply cost more than they should have. You carry them alone, not because nobody cares, but because there is no good way to bring them up. And they shape you just as much as the bright things do. Maybe more.',
        'And the small victories work the same way. There were mornings you chose to be decent when it would have been easier not to be. Times you stayed calm. Times you helped someone and never mentioned it. No one gave you anything for those. They still became part of you.',
        'This is the quiet arithmetic of a person. A little kindness here. A little stubbornness there. Some music. Some grief. Some ridiculous inside joke that has outlived its own origin. Every single one of those moments is still inside you, running underneath the surface of who you are today, invisible and load-bearing.',
        'Nothing is wasted. Not the boring years. Not the wrong turns. Not the friendships that faded, not the versions of yourself you are slightly embarrassed by now. They were all necessary. They were the scaffolding. You cannot remove them without changing the shape of the building.',
        'So when someone says they admire who you have become, understand what they are really saying. They are not talking about the result. They are talking about everything it took. Every unremarkable day that quietly voted for the person standing here now.']
        } />
      
    </Chapter>);

}