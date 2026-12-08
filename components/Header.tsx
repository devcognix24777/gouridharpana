'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { Dictionary, Locale } from '@/lib/i18n';
import { locales, localeMeta } from '@/lib/i18n';
import { KolamMark } from './Motifs';

type NavKey = keyof Dictionary['nav'];
interface Group {
  label: NavKey;
  items: { key: NavKey; href: string }[];
}

export function navGroups(): Group[] {
  return [
    { label: 'groupAcademy', items: [ { key: 'about', href: 'about' }, { key: 'guru', href: 'guru' }, { key: 'achievements', href: 'achievements' }, { key: 'testimonials', href: 'testimonials' } ] },
    { label: 'groupDance', items: [ { key: 'mohiniyattam', href: 'mohiniyattam' }, { key: 'bharatanatyam', href: 'bharatanatyam' } ] },
    { label: 'courses', items: [ { key: 'courses', href: 'courses' } ] },
    { label: 'groupStage', items: [ { key: 'performances', href: 'performances' }, { key: 'events', href: 'events' }, { key: 'gallery', href: 'gallery' } ] },
    { label: 'groupLearn', items: [ { key: 'blog', href: 'blog' } ] },
    { label: 'contact', items: [ { key: 'contact', href: 'contact' } ] },
  ];
}

function switchLocalePath(pathname: string, to: Locale) {
  const parts = pathname.split('/').filter(Boolean);
  if (parts.length && (locales as readonly string[]).includes(parts[0])) parts[0] = to;
  else parts.unshift(to);
  return `/${parts.join('/')}/`;
}

export function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const pathname = usePathname() || `/${locale}/`;
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const groups = navGroups();
  const href = (p: string) => `/${locale}/${p ? `${p}/` : ''}`;
  const isActive = (p: string) => pathname.startsWith(`/${locale}/${p}`);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(null);
    setMobile(false);
  }, [pathname]);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(null);
        if (mobile) {
          setMobile(false);
          menuBtn.current?.focus();
        }
      }
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [mobile]);

  // lock scroll and trap focus in the mobile menu
  useEffect(() => {
    if (!mobile) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const first = dialogRef.current?.querySelector<HTMLElement>('a,button');
    first?.focus();
    const trap = (e: KeyboardEvent) => {
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const els = Array.from(dialogRef.current.querySelectorAll<HTMLElement>('a,button'));
      if (!els.length) return;
      const a = els[0];
      const z = els[els.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    };
    document.addEventListener('keydown', trap);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', trap);
    };
  }, [mobile]);

  const closeMobile = useCallback(() => {
    setMobile(false);
    menuBtn.current?.focus();
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,box-shadow,border-color] duration-500 ${
        scrolled ? 'border-b border-sand bg-ivory/95 shadow-[0_1px_0_rgba(0,0,0,0.02)]' : 'border-b border-transparent bg-ivory'
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-maroon focus:px-4 focus:py-2 focus:text-ivory">
        {dict.nav.skip}
      </a>
      <div className="container-x flex h-[4.5rem] items-center justify-between gap-6">
        <Link href={href('')} className="group flex items-center gap-3 text-maroon" aria-label={dict.home.heroTitle}>
          <KolamMark size={34} className="text-gold transition-transform duration-700 group-hover:rotate-45" />
          <span className="flex flex-col leading-none">
            <span className="font-display text-[1.45rem] font-semibold tracking-wide">Gouridharpana</span>
            <span className="mt-1 text-[0.6rem] uppercase tracking-[0.3em] text-gold-deep">Dance Academy</span>
          </span>
        </Link>

        <nav ref={navRef} aria-label={dict.nav.primary} className="hidden items-center lg:flex">
          <ul className="flex items-center gap-1">
            {groups.map((g) =>
              g.items.length === 1 ? (
                <li key={g.label}>
                  <Link
                    href={href(g.items[0].href)}
                    aria-current={isActive(g.items[0].href) ? 'page' : undefined}
                    className={`block px-3 py-2 text-[0.92rem] transition-colors hover:text-maroon ${isActive(g.items[0].href) ? 'text-maroon' : 'text-ink/80'}`}
                  >
                    <span className="link-line pb-0.5">{dict.nav[g.items[0].key]}</span>
                  </Link>
                </li>
              ) : (
                <li key={g.label} className="relative">
                  <button
                    type="button"
                    aria-expanded={open === g.label}
                    aria-controls={`menu-${g.label}`}
                    onClick={() => setOpen(open === g.label ? null : g.label)}
                    className={`flex items-center gap-1.5 px-3 py-2 text-[0.92rem] transition-colors hover:text-maroon ${
                      g.items.some((i) => isActive(i.href)) ? 'text-maroon' : 'text-ink/80'
                    }`}
                  >
                    {dict.nav[g.label]}
                    <svg width="9" height="6" viewBox="0 0 9 6" aria-hidden="true" className={`transition-transform duration-300 ${open === g.label ? 'rotate-180' : ''}`}>
                      <path d="M1 1l3.5 3.5L8 1" stroke="currentColor" fill="none" strokeWidth="1" />
                    </svg>
                  </button>
                  <AnimatePresence>
                    {open === g.label && (
                      <motion.ul
                        id={`menu-${g.label}`}
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.25 }}
                        className="absolute left-0 top-full mt-2 min-w-[15rem] border border-sand bg-ivory py-3 shadow-[0_18px_40px_-24px_rgba(58,14,19,0.35)]"
                      >
                        {g.items.map((i) => (
                          <li key={i.key}>
                            <Link
                              href={href(i.href)}
                              aria-current={isActive(i.href) ? 'page' : undefined}
                              className="block px-5 py-2 text-[0.92rem] text-ink/85 transition-colors hover:bg-cream hover:text-maroon"
                            >
                              {dict.nav[i.key]}
                            </Link>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-1 text-[0.78rem] md:flex" role="group" aria-label={dict.nav.language}>
            {locales.map((l) => (
              <Link
                key={l}
                href={switchLocalePath(pathname, l)}
                hrefLang={localeMeta[l].htmlLang}
                lang={localeMeta[l].htmlLang}
                aria-current={l === locale ? 'true' : undefined}
                className={`px-1.5 py-1 transition-colors ${l === locale ? 'text-maroon underline decoration-gold underline-offset-4' : 'text-muted hover:text-maroon'}`}
              >
                {localeMeta[l].short}
                <span className="sr-only"> ({localeMeta[l].label})</span>
              </Link>
            ))}
          </div>
          <Link href={href('admissions')} className="btn btn-primary hidden !px-4 !py-2.5 sm:inline-flex">
            {dict.nav.admissions}
          </Link>
          <button
            ref={menuBtn}
            type="button"
            className="flex h-11 w-11 items-center justify-center text-maroon lg:hidden"
            aria-expanded={mobile}
            aria-controls="mobile-menu"
            onClick={() => setMobile(true)}
          >
            <span className="sr-only">{dict.nav.menu}</span>
            <svg width="26" height="14" viewBox="0 0 26 14" aria-hidden="true">
              <path d="M0 1h26M6 7h20M0 13h26" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobile && (
          <motion.div
            id="mobile-menu"
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={dict.nav.menu}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] overflow-y-auto bg-maroon-deep text-ivory"
          >
            <div className="container-x flex h-[4.5rem] items-center justify-between">
              <span className="font-display text-2xl">Gouridharpana</span>
              <button type="button" onClick={closeMobile} className="flex h-11 items-center gap-2 text-sm uppercase tracking-[0.2em] text-gold-light">
                {dict.nav.close}
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="1.2" /></svg>
              </button>
            </div>
            <nav aria-label={dict.nav.primary} className="container-x pb-16 pt-6">
              <Link href={href('')} className="block py-2 font-display text-3xl">{dict.nav.home}</Link>
              {groups.map((g, gi) => (
                <motion.div
                  key={g.label}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * gi + 0.1, duration: 0.5 }}
                  className="border-t border-ivory/15 py-4"
                >
                  {g.items.length > 1 && <p className="eyebrow on-dark mb-2">{dict.nav[g.label]}</p>}
                  <ul>
                    {g.items.map((i) => (
                      <li key={i.key}>
                        <Link href={href(i.href)} className="block py-1.5 font-display text-[1.7rem] leading-tight hover:text-gold-light">
                          {dict.nav[i.key]}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
              <Link href={href('admissions')} className="btn btn-gold mt-6">{dict.cta.apply}</Link>
              <div className="mt-8 flex gap-4 text-sm" role="group" aria-label={dict.nav.language}>
                {locales.map((l) => (
                  <Link key={l} href={switchLocalePath(pathname, l)} lang={localeMeta[l].htmlLang} hrefLang={localeMeta[l].htmlLang}
                    className={l === locale ? 'text-gold-light underline underline-offset-4' : 'text-ivory/80'}>
                    {localeMeta[l].label}
                  </Link>
                ))}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
