'use client';

import { useEffect } from 'react';

/**
 * Brief opening screen, once per browser session. It is drawn and dismissed with CSS
 * (≤1.2 s, hidden entirely under prefers-reduced-motion), so content is never blocked.
 * An inline script in <head> marks the session as seen before first paint on later pages.
 */
export function Loader({ label, skip }: { label: string; skip: string }) {
  useEffect(() => {
    try {
      sessionStorage.setItem('gd-intro', '1');
    } catch {}
  }, []);
  return (
    <div className="gd-loader" aria-hidden="true" data-loader>
      <div className="flex flex-col items-center gap-5">
        <svg width="64" height="64" viewBox="0 0 40 40" fill="none" className="draw text-gold-light">
          <g stroke="currentColor" strokeWidth="0.8" strokeLinecap="round">
            <path d="M20 4 C27 4 28 12 20 12 C12 12 13 4 20 4 Z" />
            <path d="M20 28 C27 28 28 36 20 36 C12 36 13 28 20 28 Z" />
            <path d="M4 20 C4 13 12 12 12 20 C12 28 4 27 4 20 Z" />
            <path d="M28 20 C28 13 36 12 36 20 C36 28 28 27 28 20 Z" />
          </g>
        </svg>
        <p className="word font-display text-3xl tracking-wide">{label}</p>
        <button
          type="button"
          tabIndex={-1}
          onClick={() => document.documentElement.classList.add('gd-skip')}
          className="word mt-2 text-[0.7rem] uppercase tracking-[0.3em] text-ivory/70 hover:text-ivory"
        >
          {skip}
        </button>
      </div>
    </div>
  );
}

export const loaderHeadScript = `try{if(sessionStorage.getItem('gd-intro')){document.documentElement.classList.add('gd-seen')}}catch(e){}`;
