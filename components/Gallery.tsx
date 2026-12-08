'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { Photo, Video } from '@/lib/site';
import { asset } from '@/lib/site';
import { VideoEmbed } from './VideoEmbed';

interface Labels {
  all: string;
  videos: string;
  close: string;
  prev: string;
  next: string;
  play: string;
  openInstagram: string;
  openFacebook: string;
  filter: string;
}

export function Gallery({ photos, videos, labels, categories }: { photos: Photo[]; videos: Video[]; labels: Labels; categories: string[] }) {
  const [filter, setFilter] = useState<string>('all');
  const [index, setIndex] = useState<number | null>(null);
  const shown = filter === 'all' ? photos : photos.filter((p) => p.category === filter);
  const tabs = ['all', ...categories, 'videos'];

  return (
    <div>
      <div role="tablist" aria-label={labels.filter} className="mb-10 flex flex-wrap gap-x-6 gap-y-2 border-b border-sand">
        {tabs.map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={filter === t}
            onClick={() => setFilter(t)}
            className={`relative -mb-px py-3 text-[0.82rem] uppercase tracking-[0.16em] transition-colors ${filter === t ? 'text-maroon' : 'text-muted hover:text-maroon'}`}
          >
            {t === 'all' ? labels.all : t === 'videos' ? labels.videos : t}
            {filter === t && <motion.span layoutId="gallery-tab" className="absolute inset-x-0 bottom-0 h-px bg-maroon" />}
          </button>
        ))}
      </div>

      {filter === 'videos' ? (
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {videos.map((v) => (
            <VideoEmbed key={v.url} {...v} playLabel={labels.play} openLabel={v.platform === 'instagram' ? labels.openInstagram : labels.openFacebook} />
          ))}
        </div>
      ) : (
        <motion.ul layout className="masonry">
          <AnimatePresence mode="popLayout">
            {shown.map((p, i) => (
              <motion.li
                key={p.src}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <button type="button" onClick={() => setIndex(i)} className="group block w-full overflow-hidden text-left" aria-label={`${p.caption}: open larger`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={asset(p.src)}
                    alt={p.alt}
                    width={p.width}
                    height={p.height}
                    loading="lazy"
                    className="h-auto w-full transition-transform duration-[1.1s] ease-out group-hover:scale-[1.035]"
                  />
                </button>
                <p className="mt-2 flex justify-between gap-3 text-[0.8rem] text-muted">
                  <span>{p.caption}</span>
                  <span className="uppercase tracking-[0.14em] text-gold-deep">{p.category}</span>
                </p>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      )}

      <Lightbox photos={shown} index={index} setIndex={setIndex} labels={labels} />
    </div>
  );
}

export function Lightbox({
  photos,
  index,
  setIndex,
  labels,
}: {
  photos: Photo[];
  index: number | null;
  setIndex: (i: number | null) => void;
  labels: Pick<Labels, 'close' | 'prev' | 'next'>;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const open = index !== null;
  const go = useCallback(
    (d: number) => {
      if (index === null) return;
      setIndex((index + d + photos.length) % photos.length);
    },
    [index, photos.length, setIndex],
  );

  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement as HTMLElement;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    ref.current?.querySelector<HTMLElement>('[data-close]')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIndex(null);
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === 'Tab' && ref.current) {
        const els = Array.from(ref.current.querySelectorAll<HTMLElement>('button'));
        const a = els[0];
        const z = els[els.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', onKey);
      lastFocus.current?.focus();
    };
  }, [open, go, setIndex]);

  const p = index !== null ? photos[index] : null;
  return (
    <AnimatePresence>
      {p && (
        <motion.div
          ref={ref}
          role="dialog"
          aria-modal="true"
          aria-label={p.caption}
          className="fixed inset-0 z-[80] flex flex-col bg-[#1a0a0c]/95 text-ivory"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => { if (e.target === e.currentTarget) setIndex(null); }}
        >
          <div className="flex items-center justify-between px-5 py-4 text-[0.8rem] uppercase tracking-[0.2em]">
            <span aria-live="polite">{(index ?? 0) + 1} / {photos.length}</span>
            <button data-close type="button" onClick={() => setIndex(null)} className="px-2 py-2 text-gold-light hover:text-ivory">{labels.close} ✕</button>
          </div>
          <div className="relative flex flex-1 items-center justify-center px-4 pb-4 md:px-20" onClick={(e) => { if (e.target === e.currentTarget) setIndex(null); }}>
            <AnimatePresence mode="wait">
              <motion.figure
                key={p.src}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35 }}
                className="flex max-h-full flex-col items-center"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={asset(p.src)} alt={p.alt} className="max-h-[72vh] w-auto max-w-full object-contain" />
                <figcaption className="mt-4 text-center text-[0.9rem] text-ivory/85">
                  {p.caption}
                  {p.credit ? <span className="block text-[0.75rem] text-ivory/60">Photograph: {p.credit}</span> : null}
                </figcaption>
              </motion.figure>
            </AnimatePresence>
            <button type="button" onClick={() => go(-1)} className="absolute left-2 top-1/2 -translate-y-1/2 p-3 text-3xl text-ivory/80 hover:text-gold-light md:left-6" aria-label={labels.prev}>‹</button>
            <button type="button" onClick={() => go(1)} className="absolute right-2 top-1/2 -translate-y-1/2 p-3 text-3xl text-ivory/80 hover:text-gold-light md:right-6" aria-label={labels.next}>›</button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
