import React, { useEffect, useRef, useState } from 'react';
import { ParticleText } from './ParticleText';

type LoaderProps = {
  onDone: () => void;
};

type Phase =
'line1' |
'line2' |
'dedication' |
'gather' |
'hold' |
'dissolve' |
'out';

const SEQUENCE: {phase: Phase;at: number;}[] = [
{ phase: 'line1', at: 900 },
{ phase: 'line2', at: 4200 },
{ phase: 'dedication', at: 8600 },
{ phase: 'gather', at: 12600 },
{ phase: 'hold', at: 16200 },
{ phase: 'dissolve', at: 18600 },
{ phase: 'out', at: 20600 }];


/**
 * The opening title card. Black screen, a drifting particle field, three
 * quiet lines, and then the dust slowly finding his name.
 */
export function Loader({ onDone }: LoaderProps) {
  const [phase, setPhase] = useState<Phase>('line1');
  const [leaving, setLeaving] = useState(false);
  const doneRef = useRef(false);

  const finish = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    setLeaving(true);
    window.setTimeout(onDone, 1400);
  };

  useEffect(() => {
    const timers = SEQUENCE.map(({ phase: p, at }) =>
    window.setTimeout(() => {
      if (doneRef.current) return;
      if (p === 'out') finish();else
      setPhase(p);
    }, at)
    );
    return () => timers.forEach((t) => window.clearTimeout(t));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') finish();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const show = (p: Phase[]) => p.includes(phase);

  return (
    <div
      className={`fixed inset-0 z-[80] bg-black flex flex-col items-center justify-center px-6 transition-opacity duration-[1400ms] ${
      leaving ? 'opacity-0 pointer-events-none' : 'opacity-100'}`
      }
      role="status"
      aria-live="polite">
      
      {/* particle field / name formation */}
      <div className="absolute inset-0">
        <ParticleText
          text="VEDANT"
          active={show(['gather', 'hold', 'dissolve'])}
          dissolve={phase === 'dissolve'}
          className="w-full h-full"
          scale={0.13} />
        
      </div>

      {/* faint vignette so the words sit inside the dark */}
      <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_50%,rgba(0,0,0,0)_30%,rgba(0,0,0,0.85)_100%)]" />

      <div className="relative z-10 max-w-3xl text-center">
        <p
          className={`font-serif font-light text-cream/85 text-2xl sm:text-3xl md:text-4xl leading-[1.6] transition-all duration-[2200ms] ease-out ${
          show(['line1']) ?
          'opacity-100 blur-0 translate-y-0' :
          'opacity-0 blur-md translate-y-3'} ${
          phase === 'line1' ? '' : 'absolute inset-x-0'}`}>
          
          Some people enter our lives…
        </p>

        <p
          className={`font-serif font-light text-cream/85 text-2xl sm:text-3xl md:text-4xl leading-[1.6] transition-all duration-[2200ms] ease-out ${
          show(['line2']) ?
          'opacity-100 blur-0 translate-y-0' :
          'opacity-0 blur-md translate-y-3'} ${
          phase === 'line2' ? '' : 'absolute inset-x-0 top-0'}`}>
          
          …and quietly change everything.
        </p>

        <p
          className={`chapter-label text-[0.62rem] sm:text-xs text-gold/80 transition-all duration-[2200ms] ease-out ${
          show(['dedication']) ?
          'opacity-100 blur-0' :
          'opacity-0 blur-md'} ${
          phase === 'dedication' ? '' : 'absolute inset-x-0 top-0'}`}>
          
          This is for Vedant.
        </p>
      </div>

      <button
        type="button"
        onClick={finish}
        className={`absolute bottom-10 right-8 chapter-label text-[0.55rem] text-muted/60 hover:text-cream/80 transition-colors duration-700 ${
        leaving ? 'opacity-0' : 'opacity-100'}`
        }>
        
        Skip
      </button>

      <div className="film-grain" />
    </div>);

}