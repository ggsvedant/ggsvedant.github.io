import React, { ReactNode, useEffect, useRef, useState } from 'react';

/** Shared IntersectionObserver hook — fires once when the element enters view. */
export function useInView<T extends HTMLElement>(
threshold = 0.18,
rootMargin = '0px 0px -12% 0px')
: [React.RefObject<T>, boolean] {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, rootMargin]);

  return [ref, inView];
}

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
  slow?: boolean;
  threshold?: number;
};

/** Fades, un-blurs and lifts its children into view. */
export function Reveal({
  children,
  delay = 0,
  className = '',
  slow = false,
  threshold = 0.18
}: RevealProps) {
  const [ref, inView] = useInView<HTMLDivElement>(threshold);
  return (
    <div
      ref={ref}
      className={`reveal ${slow ? 'reveal-slow' : ''} ${
      inView ? 'is-visible' : ''} ${
      className}`}
      style={{ transitionDelay: `${delay}ms` }}>
      
      {children}
    </div>);

}

type WordRevealProps = {
  text: string;
  className?: string;
  stagger?: number;
  delay?: number;
  threshold?: number;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
};

/** Reveals a line of text word by word, each one drifting out of a soft blur. */
export function WordReveal({
  text,
  className = '',
  stagger = 90,
  delay = 0,
  threshold = 0.3,
  as = 'h2'
}: WordRevealProps) {
  const [ref, inView] = useInView<HTMLHeadingElement>(threshold);
  const Tag = as as React.ElementType;
  const words = text.split(' ');

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {words.map((word, i) =>
      <span
        key={`${word}-${i}`}
        aria-hidden="true"
        className={`word ${inView ? 'is-visible' : ''}`}
        style={{ transitionDelay: `${delay + i * stagger}ms` }}>
        
          {word}
          {i < words.length - 1 ? '\u00A0' : ''}
        </span>
      )}
    </Tag>);

}

type ParagraphsProps = {
  lines: string[];
  className?: string;
  itemClassName?: string;
  step?: number;
  baseDelay?: number;
};

/** A stack of paragraphs that surface one after another, with breathing room. */
export function StaggeredLines({
  lines,
  className = '',
  itemClassName = '',
  step = 260,
  baseDelay = 0
}: ParagraphsProps) {
  return (
    <div className={className}>
      {lines.map((line, i) =>
      <Reveal key={i} delay={baseDelay + i * step} threshold={0.12}>
          <p className={itemClassName}>{line}</p>
        </Reveal>
      )}
    </div>);

}