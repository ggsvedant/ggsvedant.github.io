import React, { useEffect, useState } from 'react';
import { CinematicBackground } from './components/CinematicBackground';
import { Loader } from './components/Loader';
import { Navigation, NavSection } from './components/Navigation';
import { Hero } from './components/Hero';
import { ChapterBeginning } from './components/chapters/ChapterBeginning';
import { ChapterGrowing } from './components/chapters/ChapterGrowing';
import { ChapterBecome } from './components/chapters/ChapterBecome';
import { ChapterSmallWorlds } from './components/chapters/ChapterSmallWorlds';
import { ChapterWeight } from './components/chapters/ChapterWeight';
import { ChapterPeople } from './components/chapters/ChapterPeople';
import { ChapterToday } from './components/chapters/ChapterToday';
import { TimelineInterlude } from './components/TimelineInterlude';
import { ChapterTomorrow } from './components/chapters/ChapterTomorrow';
import { Letter } from './components/Letter';
import { FinalScene } from './components/FinalScene';
import { EndingSequence } from './components/EndingSequence';
import { EasterEgg } from './components/EasterEgg';

const SECTIONS: NavSection[] = [
{ id: 'hero', label: 'Still Here' },
{ id: 'beginning', label: 'The Beginning' },
{ id: 'growing', label: 'Growing Quietly' },
{ id: 'become', label: 'The People We Become' },
{ id: 'worlds', label: 'Small Worlds' },
{ id: 'weight', label: 'The Weight We Carry' },
{ id: 'people', label: 'People Who Stay' },
{ id: 'today', label: 'The Shape of Today' },
{ id: 'timeline', label: 'The Line We Walk' },
{ id: 'tomorrow', label: 'A Sky Full of Tomorrows' },
{ id: 'letter', label: 'The Letter' },
{ id: 'final', label: 'Unforgettable' },
{ id: 'ending', label: 'Still Here' }];


export function App() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (loaded) root.classList.remove('lock-scroll');else
    root.classList.add('lock-scroll');
    return () => root.classList.remove('lock-scroll');
  }, [loaded]);

  return (
    <div className="relative w-full min-h-screen bg-black text-cream antialiased">
      <CinematicBackground />

      <Navigation sections={SECTIONS} visible={loaded} />

      <main
        className={`relative z-10 w-full transition-opacity duration-[2400ms] ${
        loaded ? 'opacity-100' : 'opacity-0'}`
        }>
        
        <Hero />
        <ChapterBeginning />
        <ChapterGrowing />
        <ChapterBecome />
        <ChapterSmallWorlds />
        <ChapterWeight />
        <ChapterPeople />
        <ChapterToday />
        <TimelineInterlude />
        <ChapterTomorrow />
        <Letter />
        <FinalScene />
        <EndingSequence />
      </main>

      <EasterEgg />

      {/* atmosphere overlays */}
      <div className="vignette" aria-hidden="true" />
      <div className="scanline" aria-hidden="true" />
      <div className="film-grain" aria-hidden="true" />

      {!loaded && <Loader onDone={() => setLoaded(true)} />}
    </div>);

}