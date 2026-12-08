import Link from 'next/link';
import { getDictionary, type Locale } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';
import { siteConfig, faculty, press } from '@/lib/site';
import { PageHero } from '@/components/PageHero';
import { TranslationNote } from '@/components/TranslationNote';
import { Reveal, MaskedText, Parallax } from '@/components/Motion';
import { SectionNumber, KasavuRule } from '@/components/Motifs';
import { Photo } from '@/components/Photo';
import { EmptyState } from '@/components/EmptyState';
import { CtaBand } from '@/components/CtaBand';

export const generateMetadata = ({ params }: { params: Promise<{ locale: string }> }) => pageMetadata(params, 'about', 'about', '/images/watch-class.jpg');

export default async function About({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const d = getDictionary(locale);
  const p = d.pages.about;
  const href = (x: string) => `/${locale}/${x}/`;
  const method = [
    ['Posture and rhythm', 'Every student begins with the basic stance and with keeping time, the foundation everything else rests on.'],
    ['Steps and gesture', 'The adavus (units of movement) and the mudras (hand gestures) are learnt carefully and practised until they are clean and secure.'],
    ['Expression', 'Abhinaya, the art of conveying meaning and feeling, is introduced as students mature.'],
    ['Repertoire and stage', 'Students learn items of the traditional repertoire and, when ready, perform them.'],
  ];
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} intro={p.intro} image="/images/watch-class.jpg" imageAlt="A class in progress at Gouridharpana Dance Academy" />
      <TranslationNote locale={locale} dict={d} />

      <section className="container-x grid gap-12 py-24 md:grid-cols-12">
        <div className="md:col-span-5">
          <SectionNumber n="i." label="The academy" />
          <MaskedText as="h2" text="Two classical dance forms, taught in the classical way." className="mt-8 text-4xl md:text-5xl" />
        </div>
        <Reveal className="prose-academy md:col-span-6 md:col-start-7">
          <p>
            Gouridharpana Dance Academy was founded by <Link href={href('guru')}>Dr. Kalamandalam Dhanusha Sanyal</Link>, who trained at Kerala
            Kalamandalam. The academy teaches <Link href={href('mohiniyattam')}>Mohiniyattam</Link>, the classical dance of Kerala, and{' '}
            <Link href={href('bharatanatyam')}>Bharatanatyam</Link>.
          </p>
          <p>
            Classes are held at two centres, in Kokkalai, Thrissur, and in Chandapura, Kodungallur. Students who cannot attend in person learn online;
            the academy teaches students abroad, including in the USA.
          </p>
          <p>
            The founder was one of the organisers of the 2020 Guinness World Records performance of Mohiniyattam by 4,210 dancers in Thrissur,
            and in 2018 Daivadasakam brought together more than 1,500 dancers.
          </p>
        </Reveal>
      </section>

      <section className="bg-cream/60 py-24">
        <div className="container-x grid gap-12 md:grid-cols-12 md:items-start">
          <div className="md:col-span-4 md:sticky md:top-28">
            <SectionNumber n="ii." label="How we teach" />
            <h2 className="mt-8 text-4xl md:text-5xl">From the first step to the stage</h2>
          </div>
          <ol className="md:col-span-7 md:col-start-6">
            {method.map(([t, b], i) => (
              <Reveal as="li" key={t} delay={i * 0.05} className="grid grid-cols-[3.5rem_1fr] gap-4 border-t border-sand py-8 last:border-b">
                <span className="font-display text-3xl italic text-bronze">{['i', 'ii', 'iii', 'iv'][i]}.</span>
                <span>
                  <span className="block font-display text-3xl text-maroon">{t}</span>
                  <span className="mt-2 block text-muted">{b}</span>
                </span>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative">
        <Parallax className="h-[60vh] min-h-[22rem] w-full" strength={50}>
          <Photo src="/images/watch-temple-stage.jpg" alt="Dr. Kalamandalam Dhanusha Sanyal performing on a stage in Thrissur" className="h-full w-full object-cover" />
        </Parallax>
      </section>

      <section className="container-x grid gap-16 py-24 md:grid-cols-2">
        <div>
          <SectionNumber n="iii." label="Centres" />
          <ul className="mt-8 space-y-8">
            {siteConfig.centres.map((c) => (
              <li key={c.name} className="border-l border-gold pl-6">
                <p className="font-display text-3xl text-maroon">{c.locality}</p>
                <p className="mt-1 text-muted">{c.street}{c.postalCode ? `, ${c.locality} ${c.postalCode}` : `, ${c.locality}`}</p>
              </li>
            ))}
            <li className="border-l border-gold pl-6">
              <p className="font-display text-3xl text-maroon">Online</p>
              <p className="mt-1 text-muted">Live classes for students anywhere, including the USA.</p>
            </li>
          </ul>
          <Link href={href('contact')} className="btn btn-ghost mt-10">{d.cta.contact}</Link>
        </div>
        <div className="space-y-12">
          <div>
            <SectionNumber n="iv." label="Faculty" />
            <div className="mt-8">
              {faculty.length ? (
                <ul className="divide-y divide-sand border-y border-sand">
                  {faculty.map((f) => (
                    <li key={f.name} className="py-5">
                      <p className="font-display text-2xl text-maroon">{f.name}</p>
                      <p className="text-muted">{f.role}</p>
                      {f.bio && <p className="mt-2 text-[0.95rem]">{f.bio}</p>}
                    </li>
                  ))}
                </ul>
              ) : (
                <EmptyState title={d.empty.facultyTitle} body={d.empty.facultyBody} />
              )}
            </div>
          </div>
          <div>
            <SectionNumber n="v." label="Press" />
            <div className="mt-8">
              {press.length ? (
                <ul className="divide-y divide-sand border-y border-sand">
                  {press.map((pr) => (
                    <li key={pr.title} className="py-5">
                      <a href={pr.url} target="_blank" rel="noopener noreferrer" className="font-display text-2xl text-maroon hover:underline">{pr.title}</a>
                      <p className="text-muted">{[pr.publication, pr.date].filter(Boolean).join(' · ')}</p>
                    </li>
                  ))}
                </ul>
              ) : (
                <EmptyState title={d.empty.pressTitle} body={d.empty.pressBody} />
              )}
            </div>
          </div>
        </div>
      </section>
      <div className="container-x"><KasavuRule /></div>
      <div className="h-16" />
      <CtaBand locale={locale} dict={d} />
    </>
  );
}
