'use client';

import { motion, useReducedMotion, useScroll, useTransform, MotionConfig } from 'framer-motion';
import { useRef, type ReactNode, type ElementType } from 'react';

const ease = [0.22, 1, 0.36, 1] as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/** Fades and lifts content into view once. */
export function Reveal({
  children,
  delay = 0,
  className,
  y = 24,
  as = 'div',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
  as?: 'div' | 'section' | 'li' | 'article' | 'figure' | 'span';
}) {
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </Comp>
  );
}

/** Headline whose words rise from behind a mask. Text stays real text for SEO and screen readers.
 *  Under prefers-reduced-motion, MotionConfig(reducedMotion="user") skips the movement. */
export function MaskedText({
  text,
  as = 'h2',
  className,
  delay = 0,
  immediate = false,
}: {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  className?: string;
  delay?: number;
  immediate?: boolean;
}) {
  const Tag = as as ElementType;
  const words = text.split(' ');
  return (
    <Tag className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.12em] align-bottom" style={{ marginRight: '0.24em' }}>
          <motion.span
            className="inline-block"
            initial={{ y: '110%' }}
            {...(immediate ? { animate: { y: '0%' } } : { whileInView: { y: '0%' }, viewport: { once: true } })}
            transition={{ duration: 0.95, ease, delay: delay + i * 0.055 }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/** Gentle vertical parallax for an image inside an overflow-hidden frame. */
export function Parallax({ children, className, strength = 40 }: { children: ReactNode; className?: string; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-strength, strength]);
  return (
    <div ref={ref} className={`relative overflow-hidden ${className ?? ''}`}>
      <motion.div style={{ y, scale: 1.08 }} className="h-full w-full">
        {children}
      </motion.div>
    </div>
  );
}

/** Thin rule that draws across when it enters the viewport. */
export function DrawLine({ className }: { className?: string }) {
  return (
    <motion.span
      aria-hidden="true"
      className={`block h-px origin-left bg-gold ${className ?? ''}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.2, ease }}
    />
  );
}
