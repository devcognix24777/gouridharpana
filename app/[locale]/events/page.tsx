import Link from 'next/link';
import { getDictionary, type Locale } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';
import { events } from '@/lib/site';
import { PageHero } from '@/components/PageHero';
import { EventsList } from '@/components/Collections';

export const generateMetadata = ({ params }: { params: Promise<{ locale: string }> }) => pageMetadata(params, 'events', 'events');

export default async function Events({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const d = getDictionary(locale);
  const p = d.pages.events;
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} intro={p.intro} />
      <section className="container-x py-16 md:py-20">
        <EventsList events={events} dict={d} locale={locale} />
      </section>
      <section className="container-x grid gap-6 pb-24 md:grid-cols-2">
        {[
          ['special-workshops', 'Special Workshops', 'Short, focused sessions on a single theme.'],
          ['holiday-dance-camps', 'Holiday Dance Camps', 'Intensive classes during school holidays.'],
        ].map(([slug, t, b]) => (
          <Link key={slug} href={`/${locale}/courses/${slug}/`} className="group border-t border-maroon/40 pt-6">
            <span className="block font-display text-3xl text-maroon">{t} <span className="inline-block transition-transform group-hover:translate-x-1" aria-hidden="true">→</span></span>
            <span className="mt-2 block text-muted">{b}</span>
          </Link>
        ))}
      </section>
    </>
  );
}
