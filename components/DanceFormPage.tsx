import Link from 'next/link';
import type { Dictionary, Locale } from '@/lib/i18n';
import type { Post } from '@/lib/blog';
import { PageHero } from './PageHero';
import { TranslationNote } from './TranslationNote';
import { Reveal, Parallax } from './Motion';
import { KasavuRule } from './Motifs';
import { Photo } from './Photo';
import { CtaBand } from './CtaBand';

export interface DanceSection {
  id: string;
  title: string;
  body: React.ReactNode;
}

export function DanceFormPage({
  locale,
  dict,
  pageKey,
  native,
  nativeLang,
  heroImage,
  heroAlt,
  bandImage,
  bandAlt,
  sections,
  splitAt,
  posts,
}: {
  locale: Locale;
  dict: Dictionary;
  pageKey: 'mohiniyattam' | 'bharatanatyam';
  native: string;
  nativeLang: string;
  heroImage: string;
  heroAlt: string;
  bandImage: string;
  bandAlt: string;
  sections: DanceSection[];
  splitAt: number;
  posts: Post[];
}) {
  const p = dict.pages[pageKey];
  const first = sections.slice(0, splitAt);
  const rest = sections.slice(splitAt);
  const block = (list: DanceSection[], offset: number) => (
    <div className="container-x grid gap-12 py-20 md:grid-cols-12">
      <nav aria-label="On this page" className="hidden md:col-span-3 md:block">
        <ol className="sticky top-28 space-y-2 text-[0.9rem]">
          {list.map((s, i) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="group flex gap-3 text-muted hover:text-maroon">
                <span className="font-display italic text-bronze">{String(offset + i + 1).padStart(2, '0')}</span>
                <span className="link-line">{s.title}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <div className="md:col-span-8 md:col-start-5">
        {list.map((s, i) => (
          <Reveal as="section" key={s.id} className="scroll-mt-28 border-t border-sand py-12 first:border-t-0 first:pt-0">
            <div id={s.id} className="scroll-mt-28">
              <p className="font-display text-xl italic text-bronze">{String(offset + i + 1).padStart(2, '0')}</p>
              <h2 className="mt-2 text-4xl text-maroon md:text-5xl">{s.title}</h2>
              <div className="prose-academy mt-6">{s.body}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} intro={p.intro} image={heroImage} imageAlt={heroAlt} note={undefined} />
      <div className="container-x -mt-6 pb-2">
        <p className="font-display text-2xl italic text-bronze" lang={nativeLang}>{native}</p>
      </div>
      <TranslationNote locale={locale} dict={dict} />
      {block(first, 0)}
      <Parallax className="h-[55vh] min-h-[20rem] w-full" strength={45}>
        <Photo src={bandImage} alt={bandAlt} className="h-full w-full object-cover" />
      </Parallax>
      {block(rest, splitAt)}

      <section className="bg-cream/60 py-20">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="eyebrow">Learn {p.title}</p>
            <h2 className="mt-5 text-4xl md:text-5xl">At Gouridharpana</h2>
            <p className="mt-5 max-w-md text-muted">
              Classes run from beginner to arangetram preparation, in person in Thrissur and Kodungallur, and online.
            </p>
            <Link href={`/${locale}/courses/`} className="btn btn-ghost mt-8">{dict.cta.viewCourses}</Link>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            {posts.length > 0 && (
              <>
                <p className="eyebrow">{dict.nav.blog}</p>
                <ul className="mt-5 divide-y divide-sand border-y border-sand">
                  {posts.map((post) => (
                    <li key={post.slug}>
                      <Link href={`/${locale}/blog/${post.slug}/`} className="group flex items-baseline justify-between gap-6 py-5">
                        <span className="font-display text-2xl text-ink group-hover:text-maroon">{post.title}</span>
                        <span className="text-maroon" aria-hidden="true">→</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </section>
      <div className="container-x"><KasavuRule /></div>
      <CtaBand locale={locale} dict={dict} />
    </>
  );
}
