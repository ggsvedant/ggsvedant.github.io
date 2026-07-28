import React from 'react';
import { Chapter, Prose, Pull } from '../Chapter';

export function ChapterGrowing() {
  return (
    <Chapter
      id="growing"
      index="Chapter Two"
      title="Growing Quietly"
      epigraph="Nobody grows up in a single moment. It happens in small, unremarkable increments.">
      
      <Prose
        paragraphs={[
        'One day you answer a question you would have avoided a year ago. One day you handle something alone that you would have handed to someone else. One day you catch yourself being patient in a situation that used to make you furious, and you do not even notice that you have changed until much later.',
        'Growing up is mostly this: a slow exchange. Simplicity leaves and responsibility takes its place, and the trade happens so gradually that you cannot point to the exact afternoon it started. You are just suddenly the person who remembers things, who plans things, who thinks two weeks ahead instead of two hours.',
        'And there is fear in it. There always is. The fear of choosing wrong. The fear of being average. The fear that everyone else received instructions you somehow missed. Nobody talks about it much, because at some point we all silently agreed to pretend we know what we are doing. But we all felt it. We all still feel it, some days.']
        } />
      

      <Pull>
        Every mistake is just a lesson wearing an uncomfortable disguise.
      </Pull>

      <Prose
        paragraphs={[
        'The failures come first, always. The subject that refused to make sense. The plan that fell apart three days before it mattered. The version of yourself you were absolutely certain about, right up until it stopped working. And the strange part is that none of it feels like learning while it is happening. It just feels like losing.',
        'But learning rarely announces itself. It shows up later, in the way you handle the next hard thing. In how much faster you recover. In how much less you need someone else to tell you it will be alright. That is what growth actually looks like: not a triumphant montage, but a slightly steadier hand the second time around.',
        'And then there are the small victories, the ones nobody applauds. Finishing something you wanted to quit. Being honest when a lie would have been easier. Getting up on a morning that offered no reason to. Saying sorry first. Trying again on a Tuesday with nobody watching. Those are the real ones. Those are the ones that build a person.',
        'You were becoming stronger the entire time. Not in the loud way people imagine strength, with victories and announcements, but in the quiet way, where you simply kept showing up and slowly stopped needing the world to confirm that you were doing alright.',
        'The uncertainty never fully leaves. It just gets smaller relative to you. That is the secret nobody explains. You do not outgrow the fear. You outgrow the version of yourself that was ruled by it.']
        } />
      
    </Chapter>);

}