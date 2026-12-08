'use client';

import { useState } from 'react';
import type { Dictionary } from '@/lib/i18n';
import { siteConfig } from '@/lib/site';

/** No mailing service yet: hands off to the visitor's email app with a subscription request. */
export function Newsletter({ dict, tone = 'dark' }: { dict: Dictionary; tone?: 'dark' | 'light' }) {
  const [email, setEmail] = useState('');
  const dark = tone === 'dark';
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = 'Please add me to the Gouridharpana newsletter';
    const body = `Hello,\n\nPlease add ${email} to the Gouridharpana Dance Academy announcements list.\n\nThank you.`;
    window.location.href = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };
  return (
    <form onSubmit={submit} aria-labelledby="newsletter-title">
      <p id="newsletter-title" className={`font-display text-2xl ${dark ? 'text-ivory' : 'text-maroon'}`}>{dict.home.newsletterTitle}</p>
      <p className={`mt-1 text-[0.9rem] ${dark ? 'text-ivory/75' : 'text-muted'}`}>{dict.home.newsletterBody}</p>
      <div className={`mt-4 flex border-b ${dark ? 'border-gold-light/60' : 'border-maroon/40'}`}>
        <label htmlFor="newsletter-email" className="sr-only">{dict.home.newsletterPlaceholder}</label>
        <input
          id="newsletter-email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={dict.home.newsletterPlaceholder}
          className={`min-w-0 flex-1 bg-transparent py-3 text-[0.95rem] outline-none ${dark ? 'text-ivory placeholder:text-ivory/55' : 'text-ink placeholder:text-muted'}`}
        />
        <button type="submit" className={`shrink-0 px-2 text-[0.78rem] uppercase tracking-[0.2em] ${dark ? 'text-gold-light hover:text-ivory' : 'text-maroon'}`}>
          {dict.cta.subscribe} →
        </button>
      </div>
      <p className={`mt-2 text-[0.75rem] ${dark ? 'text-ivory/60' : 'text-muted'}`}>{dict.home.newsletterNote}</p>
    </form>
  );
}
