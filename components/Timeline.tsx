'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface Item {
  year: string;
  title: string;
  detail: string;
  kind: string;
}

/** Interactive timeline: a list of years on the left; the selected milestone expands on the right. */
export function Timeline({ items, label }: { items: Item[]; label: string }) {
  const [active, setActive] = useState(items.length - 1);
  const cur = items[active];
  return (
    <div className="grid gap-10 md:grid-cols-12">
      <ol className="relative md:col-span-5" aria-label={label}>
        <span className="absolute left-[0.45rem] top-2 bottom-2 w-px bg-sand" aria-hidden="true" />
        {items.map((it, i) => (
          <li key={`${it.year}-${it.title}`} className="relative">
            <button
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={i === active}
              aria-controls="timeline-detail"
              className="group flex w-full items-start gap-5 py-3 text-left"
            >
              <span
                aria-hidden="true"
                className={`relative z-10 mt-1.5 h-[0.95rem] w-[0.95rem] shrink-0 rotate-45 border transition-colors duration-300 ${
                  i === active ? 'border-maroon bg-maroon' : 'border-gold bg-ivory group-hover:bg-cream'
                }`}
              />
              <span>
                <span className={`block font-display text-lg italic ${i === active ? 'text-maroon' : 'text-gold-deep'}`}>{it.year}</span>
                <span className={`block text-[0.98rem] transition-colors ${i === active ? 'text-ink' : 'text-muted group-hover:text-ink'}`}>{it.title}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
      <div className="md:col-span-7 md:pl-8">
        <div id="timeline-detail" aria-live="polite" className="md:sticky md:top-28">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="border-l border-gold pl-8"
            >
              <p className="eyebrow">{cur.kind}</p>
              <p className="mt-3 font-display text-6xl leading-none text-maroon md:text-7xl">{cur.year}</p>
              <h3 className="mt-5 text-3xl text-ink">{cur.title}</h3>
              <p className="mt-4 max-w-lg text-muted">{cur.detail}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
