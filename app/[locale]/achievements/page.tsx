import { getDictionary, type Locale } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';
import { milestones, studentAchievements } from '@/lib/site';
import { PageHero } from '@/components/PageHero';
import { TranslationNote } from '@/components/TranslationNote';
import { Timeline } from '@/components/Timeline';
import { Reveal, DrawLine } from '@/components/Motion';
import { SectionNumber, KasavuRule } from '@/components/Motifs';
import { EmptyState } from '@/components/EmptyState';
import { CtaBand } from '@/components/CtaBand';

export const generateMetadata = ({ params }: { params: Promise<{ locale: string }> }) => pageMetadata(params, 'achievements', 'achievements');

export default async function Achievements({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const d = getDictionary(locale);
  const p = d.pages.achievements;
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} intro={p.intro} />
      <TranslationNote locale={locale} dict={d} />

      <section className="on-dark bg-maroon text-ivory">
        <div className="container-x grid gap-10 py-20 md:grid-cols-12 md:items-end">
          <Reveal className="md:col-span-7">
            <p className="eyebrow on-dark">Guinness World Records · Largest Mohiniyattam dance</p>
            <p className="mt-6 font-display text-[6rem] leading-[0.85] sm:text-[9rem]">4,210</p>
            <DrawLine className="mt-6 w-full !bg-gold-light" />
            <p className="mt-5 text-lg text-ivory/90">dancers, Thrissur, 18 January 2020</p>
          </Reveal>
          <Reveal delay={0.15} className="md:col-span-4 md:col-start-9">
            <dl className="space-y-4 text-[0.95rem]">
              <div><dt className="eyebrow on-dark">Duration</dt><dd className="mt-1 font-display text-2xl">14 min 29 s</dd></div>
              <div><dt className="eyebrow on-dark">Performed to</dt><dd className="mt-1 font-display text-2xl">Kundalinippattu</dd></div>
              <div><dt className="eyebrow on-dark">Role</dt><dd className="mt-1 text-ivory/90">Co-organised by Dr. Kalamandalam Dhanusha Sanyal</dd></div>
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="container-x py-24">
        <SectionNumber n="i." label="Timeline" />
        <h2 className="mb-14 mt-8 text-4xl md:text-5xl">Milestones of the founder</h2>
        <Timeline items={milestones} label="Milestones" />
      </section>

      <section className="container-x pb-24">
        <KasavuRule className="mb-16" />
        <SectionNumber n="ii." label={d.home.studentsEyebrow} />
        <div className="mt-10">
          {studentAchievements.length ? (
            <ul className="divide-y divide-sand border-y border-sand">
              {studentAchievements.map((s) => (
                <li key={s.title} className="grid gap-2 py-6 md:grid-cols-12">
                  <span className="font-display text-2xl text-bronze md:col-span-2">{s.year}</span>
                  <span className="md:col-span-10">
                    <span className="block font-display text-3xl text-maroon">{s.title}</span>
                    <span className="text-muted">{[s.student, s.detail].filter(Boolean).join(' · ')}</span>
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState title={d.empty.studentsTitle} body={d.empty.studentsBody} />
          )}
        </div>
      </section>
      <CtaBand locale={locale} dict={d} />
    </>
  );
}
