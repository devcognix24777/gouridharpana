import Link from 'next/link';
import { getDictionary, type Locale } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';
import { courses } from '@/lib/site';
import { PageHero } from '@/components/PageHero';
import { TranslationNote } from '@/components/TranslationNote';
import { Reveal } from '@/components/Motion';
import { CtaBand } from '@/components/CtaBand';

export const generateMetadata = ({ params }: { params: Promise<{ locale: string }> }) => pageMetadata(params, 'courses', 'courses', '/images/watch-class.jpg');

const groups: { title: string; note: string; levels: string[] }[] = [
  { title: 'Progressive levels', note: 'A path through the fundamentals to advanced repertoire.', levels: ['Level 1', 'Level 2', 'Level 3', 'Level 4'] },
  { title: 'Specialised training', note: 'For dancers working towards the stage or a career.', levels: ['Specialised'] },
  { title: 'Ways to learn', note: 'Choose the format that suits the student.', levels: ['Format'] },
  { title: 'Short programmes', note: 'Dates are announced by the academy.', levels: ['Short format'] },
];

export default async function Courses({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const d = getDictionary(locale);
  const p = d.pages.courses;
  let n = 0;
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} intro={p.intro} />
      <TranslationNote locale={locale} dict={d} />
      <div className="container-x py-16 md:py-20">
        {groups.map((g) => {
          const list = courses.filter((c) => g.levels.includes(c.level));
          return (
            <section key={g.title} className="grid gap-8 border-t border-sand py-14 first:border-t-0 md:grid-cols-12" aria-labelledby={`g-${g.levels[0]}`}>
              <div className="md:col-span-4">
                <h2 id={`g-${g.levels[0]}`} className="text-3xl text-maroon md:text-4xl">{g.title}</h2>
                <p className="mt-3 max-w-xs text-muted">{g.note}</p>
              </div>
              <ol className="md:col-span-8">
                {list.map((c) => {
                  n += 1;
                  return (
                    <Reveal as="li" key={c.slug}>
                      <Link href={`/${locale}/courses/${c.slug}/`} className="group grid grid-cols-[3rem_1fr_auto] items-baseline gap-4 border-b border-sand py-6 transition-colors hover:bg-cream/50 md:px-4">
                        <span className="font-display text-xl italic text-bronze">{String(n).padStart(2, '0')}</span>
                        <span>
                          <span className="block font-display text-3xl text-ink transition-colors group-hover:text-maroon">{c.title}</span>
                          <span className="mt-1 block max-w-xl text-[0.95rem] text-muted">{c.summary}</span>
                        </span>
                        <span className="text-maroon transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">→</span>
                      </Link>
                    </Reveal>
                  );
                })}
              </ol>
            </section>
          );
        })}
      </div>
      <CtaBand locale={locale} dict={d} />
    </>
  );
}
