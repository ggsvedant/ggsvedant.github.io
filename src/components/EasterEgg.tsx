import React, { useEffect, useState } from 'react';

const SECRETS = [
'You found something hidden. Of course you did — you always did notice the small things.',
'Somewhere in a group chat, there is a message neither of us will ever delete.',
'Twenty-nine seconds of silence between friends is still a conversation.'];


/**
 * Hidden layer: type his name anywhere in the page and a quiet line
 * surfaces from the dark. Three of them, in order.
 */
export function EasterEgg() {
  const [message, setMessage] = useState<string | null>(null);
  const [found, setFound] = useState(0);

  useEffect(() => {
    let buffer = '';
    let hideTimer = 0;

    const onKey = (e: KeyboardEvent) => {
      if (e.key.length !== 1) return;
      buffer = (buffer + e.key.toLowerCase()).slice(-6);
      if (buffer === 'vedant') {
        const next = found % SECRETS.length;
        setMessage(SECRETS[next]);
        setFound((f) => f + 1);
        buffer = '';
        window.clearTimeout(hideTimer);
        hideTimer = window.setTimeout(() => setMessage(null), 7000);
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.clearTimeout(hideTimer);
    };
  }, [found]);

  return (
    <div
      className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-[70] px-6 w-full max-w-xl pointer-events-none transition-all duration-[1400ms] ${
      message ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`
      }
      aria-live="polite">
      
      <div className="glass rounded-full px-6 py-4 text-center">
        <p className="font-serif italic font-light text-cream/80 text-sm sm:text-base leading-relaxed">
          {message}
        </p>
      </div>
    </div>);

}