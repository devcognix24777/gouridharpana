'use client';

import Link from 'next/link';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { asset } from '@/lib/site';
import { MaskedText } from './Motion';

/**
 * Home hero. Shows the configured photo with a slow Ken Burns drift,
 * or a muted looping video if `videoSrc` is set in content/site.json.
 */
export function Hero({
  eyebrow,
  tagline,
  sub,
  image,
  imageAlt,
  credit,
  videoSrc,
  videoPoster,
  primary,
  secondary,
}: {
  eyebrow: string;
  tagline: string;
  sub: string;
  image: string;
  imageAlt: string;
  credit: string;
  videoSrc?: string;
  videoPoster?: string;
  primary: { href: string; label: string };
  secondary: { href: string; label: string };
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['0%', '14%']);
  const fade = useTransform(scrollYProgress, [0, 0.8], reduce ? [1, 1] : [1, 0.2]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-ivory">
      <div className="container-x grid min-h-[calc(100svh-4.5rem)] items-center gap-10 py-10 md:grid-cols-12 md:py-14">
        <motion.div style={{ opacity: fade }} className="relative z-10 order-2 md:order-1 md:col-span-6 lg:col-span-5">
          <motion.p className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 0.8 }}>
            {eyebrow}
          </motion.p>
          <MaskedText
            as="h1"
            immediate
            delay={0.25}
            text={tagline}
            className="mt-6 text-[2.6rem] leading-[1.02] text-maroon sm:text-6xl lg:text-[4.6rem]"
          />
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="mt-7 max-w-md text-[1.05rem] text-muted"
          >
            {sub}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05, duration: 0.8 }}
            className="mt-10 flex flex-wrap gap-3"
          >
            <Link href={primary.href} className="btn btn-primary">{primary.label}</Link>
            <Link href={secondary.href} className="btn btn-ghost">{secondary.label}</Link>
          </motion.div>
        </motion.div>

        <div className="relative order-1 md:order-2 md:col-span-6 lg:col-span-7">
          <motion.div
            initial={{ clipPath: 'inset(8% 8% 8% 8%)', opacity: 0 }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="relative aspect-[4/3] overflow-hidden md:aspect-[5/6] lg:aspect-[4/3.6]"
          >
            <motion.div style={{ y }} className="absolute inset-0">
              {videoSrc && !reduce ? (
                <video className="h-full w-full object-cover" src={asset(videoSrc)} poster={asset(videoPoster || image)} autoPlay muted loop playsInline aria-label={imageAlt} />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={asset(image)} alt={imageAlt} width={1200} height={889} fetchPriority="high" className="kenburns h-full w-full object-cover" />
              )}
            </motion.div>
          </motion.div>
          <span className="pointer-events-none absolute -bottom-4 -left-4 hidden h-28 w-28 border-b border-l border-gold md:block" aria-hidden="true" />
          <span className="pointer-events-none absolute -right-4 -top-4 hidden h-28 w-28 border-r border-t border-gold md:block" aria-hidden="true" />
          <p className="mt-3 text-right text-[0.72rem] tracking-wide text-muted">{credit}</p>
        </div>
      </div>
    </section>
  );
}
