import Link from 'next/link';
import type { Dictionary, Locale } from '@/lib/i18n';
import type { AcademyEvent, Testimonial } from '@/lib/site';
import { siteConfig } from '@/lib/site';
import { EmptyState } from './EmptyState';
import { Reveal } from './Motion';
import { Photo } from './Photo';

function fmtDate(d: string) {
  const dt = new Date(d);
  if (Number.isNaN(dt.getTime())) return { day: '', month: d, year: '' };
  return {
    day: dt.toLocaleDateString('en-IN', { day: '2-digit', timeZone: 'Asia/Kolkata' }),
    month: dt.toLocaleDateString('en-IN', { month: 'short', timeZone: 'Asia/Kolkata' }),
    year: String(dt.getFullYear()),
  };
}

export function EventsList({ events, dict, locale, limit }: { events: AcademyEvent[]; dict: Dictionary; locale: Locale; limit?: number }) {
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = events.filter((e) => (e.endDate ?? e.date) >= today).sort((a, b) => (a.date < b.date ? -1 : 1));
  const list = limit ? upcoming.slice(0, limit) : upcoming;
  if (!list.length)
    return (
      <EmptyState title={dict.empty.eventsTitle} body={dict.empty.eventsBody}>
        <a className="btn btn-ghost" href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer">{dict.cta.followInstagram}</a>
        <Link className="btn btn-ghost" href={`/${locale}/contact/`}>{dict.cta.contact}</Link>
      </EmptyState>
    );
  return (
    <ol className="divide-y divide-sand border-y border-sand">
      {list.map((e) => {
        const d = fmtDate(e.date);
        return (
          <Reveal as="li" key={`${e.date}-${e.title}`} className="grid gap-4 py-8 md:grid-cols-12 md:items-baseline">
            <p className="md:col-span-2">
              <span className="font-display text-5xl leading-none text-maroon">{d.day}</span>{' '}
              <span className="eyebrow">{d.month} {d.year}</span>
            </p>
            <div className="md:col-span-7">
              {e.type && <p className="eyebrow">{e.type}</p>}
              <h3 className="mt-1 text-3xl">{e.title}</h3>
              {e.description && <p className="mt-2 text-muted">{e.description}</p>}
            </div>
            <div className="text-[0.9rem] text-muted md:col-span-3 md:text-right">
              {e.time && <p>{e.time}</p>}
              {e.venue && <p>{e.venue}</p>}
              {e.registrationUrl && (
                <a className="link-line mt-2 inline-block text-maroon" href={e.registrationUrl} target="_blank" rel="noopener noreferrer">{dict.cta.enquire} ↗</a>
              )}
            </div>
          </Reveal>
        );
      })}
    </ol>
  );
}

export function TestimonialsList({ items, dict, limit }: { items: Testimonial[]; dict: Dictionary; limit?: number }) {
  const list = limit ? items.slice(0, limit) : items;
  if (!list.length) return <EmptyState title={dict.empty.testimonialsTitle} body={dict.empty.testimonialsBody} />;
  return (
    <div className="grid gap-14 md:grid-cols-2">
      {list.map((t, i) => (
        <Reveal key={i} delay={i * 0.08} className={i % 2 ? 'md:mt-20' : ''}>
          <figure>
            <span className="font-display text-7xl leading-none text-gold" aria-hidden="true">“</span>
            <blockquote className="-mt-6 font-display text-2xl italic leading-snug text-ink md:text-3xl">{t.quote}</blockquote>
            <figcaption className="mt-5 flex items-center gap-4">
              {t.photo && <Photo src={t.photo} alt="" className="h-12 w-12 rounded-full object-cover" />}
              <span>
                <span className="block font-medium">{t.name}</span>
                {t.role && <span className="block text-[0.85rem] text-muted">{t.role}</span>}
              </span>
            </figcaption>
          </figure>
        </Reveal>
      ))}
    </div>
  );
}
