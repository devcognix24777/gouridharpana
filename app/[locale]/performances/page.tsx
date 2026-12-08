import { getDictionary, type Locale } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';
import { productions, videos, upcomingPerformances } from '@/lib/site';
import { PageHero } from '@/components/PageHero';
import { TranslationNote } from '@/components/TranslationNote';
import { Reveal, Parallax } from '@/components/Motion';
import { SectionNumber } from '@/components/Motifs';
import { Photo } from '@/components/Photo';
import { VideoEmbed } from '@/components/VideoEmbed';
import { EmptyState } from '@/components/EmptyState';
import { CtaBand } from '@/components/CtaBand';

export const generateMetadata = ({ params }: { params: Promise<{ locale: string }> }) => pageMetadata(params, 'performances', 'performances', '/images/watch-temple-stage.jpg');

export default async function Performances({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const d = getDictionary(locale);
  const p = d.pages.performances;
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} intro={p.intro} />
      <TranslationNote locale={locale} dict={d} />
      <section className="container-x py-20">
        <SectionNumber n="i." label="Productions & mass choreography" />
        <div className="mt-12 space-y-24">
          {productions.map((pr, i) => (
            <article key={pr.title} className="grid gap-10 md:grid-cols-12 md:items-center">
              <div className={`md:col-span-6 ${i % 2 ? 'md:order-2 md:col-start-7' : ''}`}>
                <Parallax className="aspect-[4/3] max-w-lg" strength={25}>
                  <Photo src={pr.image} alt={pr.imageAlt} className="h-full w-full object-cover" />
                </Parallax>
              </div>
              <Reveal className={`md:col-span-5 ${i % 2 ? 'md:order-1' : 'md:col-start-8'}`}>
                <p className="font-display text-6xl italic text-bronze">{pr.year}</p>
                <h2 className="mt-3 text-4xl text-maroon md:text-5xl">{pr.title}</h2>
                {pr.place && <p className="eyebrow mt-4">{pr.place}</p>}
                <p className="mt-5 text-muted">{pr.summary}</p>
              </Reveal>
            </article>
          ))}
        </div>
      </section>

      <section className="on-dark bg-maroon-deep py-20 text-ivory">
        <div className="container-x">
          <p className="eyebrow on-dark">Films</p>
          <h2 className="mt-5 text-4xl md:text-5xl">Watch the founder and the academy</h2>
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 [&_figcaption_span]:text-ivory [&_figcaption_a]:text-gold-light">
            {videos.map((v) => (
              <VideoEmbed key={v.url} {...v} playLabel={d.cta.loadVideo} openLabel={v.platform === 'instagram' ? d.cta.openInstagram : d.cta.openFacebook} />
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-20">
        <SectionNumber n="ii." label="Upcoming" />
        <div className="mt-10">
          {upcomingPerformances.length ? (
            <ul className="divide-y divide-sand border-y border-sand">
              {upcomingPerformances.map((u) => (
                <li key={u.title} className="grid gap-2 py-6 md:grid-cols-12">
                  <span className="font-display text-2xl text-bronze md:col-span-3">{u.date}</span>
                  <span className="md:col-span-9"><span className="block font-display text-3xl text-maroon">{u.title}</span>{u.venue && <span className="text-muted">{u.venue}</span>}</span>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState title={d.empty.upcomingTitle} body={d.empty.upcomingBody} />
          )}
        </div>
      </section>
      <CtaBand locale={locale} dict={d} />
    </>
  );
}
