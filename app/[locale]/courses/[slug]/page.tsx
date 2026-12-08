import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getDictionary, locales, type Locale } from '@/lib/i18n';
import { buildMetadata } from '@/lib/seo';
import { courses, siteConfig, SITE_URL } from '@/lib/site';
import { TranslationNote } from '@/components/TranslationNote';
import { MaskedText, Reveal } from '@/components/Motion';
import { KasavuRule, KolamMark } from '@/components/Motifs';
import { JsonLd } from '@/components/JsonLd';

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => courses.map((c) => ({ locale, slug: c.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const c = courses.find((x) => x.slug === slug);
  if (!c) return {};
  return buildMetadata({ locale, path: `courses/${slug}`, title: `${c.title} course`, description: c.summary });
}

export default async function CoursePage({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale, slug } = await params;
  const d = getDictionary(locale);
  const i = courses.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const c = courses[i];
  const prev = courses[(i - 1 + courses.length) % courses.length];
  const next = courses[(i + 1) % courses.length];
  const facts: [string, string][] = [
    ['Dance form', c.danceForm],
    ['Eligibility', c.eligibility],
    ['Age group', c.ageGroup],
    ['Duration', c.duration],
    ['Class frequency', c.frequency],
    ['Learning outcomes', c.outcomes],
    ['Faculty', c.faculty],
    ['Fee', c.fee],
    ['Availability', c.availability],
  ];
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Course',
          name: `${c.title} (${c.danceForm})`,
          description: c.description,
          provider: { '@type': 'EducationalOrganization', name: siteConfig.name, url: `${SITE_URL}/` },
        }}
      />
      <section className="container-x pb-12 pt-14 md:pt-20">
        <nav aria-label="Breadcrumb" className="text-[0.85rem] text-muted">
          <Link href={`/${locale}/courses/`} className="link-line">{d.nav.courses}</Link> <span aria-hidden="true">/</span> <span aria-current="page">{c.title}</span>
        </nav>
        <div className="mt-10 grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="eyebrow">{c.level}</p>
            <MaskedText as="h1" immediate text={c.title} className="mt-5 text-6xl text-maroon md:text-8xl" />
            <Reveal delay={0.25}><p className="mt-6 max-w-2xl text-xl text-muted">{c.summary}</p></Reveal>
          </div>
          <div className="md:col-span-3 md:col-start-10">
            <KolamMark size={88} className="text-gold" />
          </div>
        </div>
        <KasavuRule className="mt-12" />
      </section>
      <TranslationNote locale={locale} dict={d} />

      <section className="container-x grid gap-14 pb-24 pt-10 md:grid-cols-12">
        <div className="md:col-span-6">
          <Reveal className="prose-academy">
            <p>{c.description}</p>
          </Reveal>
          <h2 className="mt-12 text-3xl text-maroon">What the course covers</h2>
          <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
            {c.focus.map((f, k) => (
              <li key={f} className="flex gap-4 border-t border-sand py-4">
                <span className="font-display italic text-bronze">{String(k + 1).padStart(2, '0')}</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <div className="mt-12 flex flex-wrap gap-3">
            <Link href={`/${locale}/admissions/?course=${c.slug}`} className="btn btn-primary">{d.cta.apply}</Link>
            <a href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(`Hello, I would like to know more about the ${c.title} course at Gouridharpana Dance Academy.`)}`} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              {d.cta.enquire} · {d.cta.whatsapp}
            </a>
          </div>
        </div>
        <aside className="md:col-span-5 md:col-start-8">
          <div className="border border-sand bg-cream/40 p-6 md:p-8">
            <p className="eyebrow">Course details</p>
            <dl className="mt-4 divide-y divide-sand">
              {facts.map(([k, v]) => (
                <div key={k} className="grid grid-cols-2 gap-4 py-3 text-[0.95rem]">
                  <dt className="text-muted">{k}</dt>
                  <dd className={v === 'On enquiry' ? 'italic text-muted' : 'text-ink'}>{v === 'On enquiry' ? d.common.onEnquiry : v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-[0.82rem] text-muted">{siteConfig.admissions.note}</p>
          </div>
        </aside>
      </section>

      <nav aria-label="More courses" className="border-t border-sand">
        <div className="container-x grid grid-cols-2">
          <Link href={`/${locale}/courses/${prev.slug}/`} className="group border-r border-sand py-10 pr-6">
            <span className="eyebrow">← Previous</span>
            <span className="mt-2 block font-display text-2xl text-ink group-hover:text-maroon md:text-3xl">{prev.title}</span>
          </Link>
          <Link href={`/${locale}/courses/${next.slug}/`} className="group py-10 pl-6 text-right">
            <span className="eyebrow">Next →</span>
            <span className="mt-2 block font-display text-2xl text-ink group-hover:text-maroon md:text-3xl">{next.title}</span>
          </Link>
        </div>
      </nav>
    </>
  );
}
