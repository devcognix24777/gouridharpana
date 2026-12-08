import { getDictionary, type Locale } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';
import { courses, siteConfig, whatsappLink } from '@/lib/site';
import { PageHero } from '@/components/PageHero';
import { TranslationNote } from '@/components/TranslationNote';
import { AdmissionForm } from '@/components/AdmissionForm';
import { Photo } from '@/components/Photo';

export const generateMetadata = ({ params }: { params: Promise<{ locale: string }> }) => pageMetadata(params, 'admissions', 'admissions', '/images/guru-teaching.jpg');

export default async function Admissions({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const d = getDictionary(locale);
  const p = d.pages.admissions;
  const c = siteConfig.contact;
  const steps = [
    ['Apply', 'Complete the form with the student’s details and the course you are interested in.'],
    ['Send', 'Send the details to the academy on WhatsApp or by email, with the photo and document.'],
    ['Hear back', 'The academy contacts you about batch times, fees and seat availability.'],
    ['Begin', 'Join a first class at a centre or online.'],
  ];
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} intro={p.intro} />
      <TranslationNote locale={locale} dict={d} />
      <section className="container-x grid gap-16 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-7">
          <AdmissionForm dict={d} locale={locale} courses={courses.map((x) => ({ slug: x.slug, title: x.title }))} />
        </div>
        <aside className="md:col-span-4 md:col-start-9">
          <div className="md:sticky md:top-28">
            <p className="eyebrow">How admission works</p>
            <ol className="mt-6 space-y-6">
              {steps.map(([t, b], i) => (
                <li key={t} className="grid grid-cols-[2.5rem_1fr] gap-3">
                  <span className="font-display text-2xl italic text-bronze">{i + 1}.</span>
                  <span>
                    <span className="block font-display text-2xl text-maroon">{t}</span>
                    <span className="block text-[0.95rem] text-muted">{b}</span>
                  </span>
                </li>
              ))}
            </ol>
            <div className="mt-10 border-t border-sand pt-6 text-[0.95rem]">
              <p className="text-muted">Questions before applying?</p>
              <p className="mt-2"><a className="link-line text-maroon" href={`tel:${c.phoneHref}`}>{c.phone}</a></p>
              <p><a className="link-line text-maroon" href={whatsappLink()} target="_blank" rel="noopener noreferrer">{d.cta.whatsapp}</a></p>
              <p><a className="link-line break-all text-maroon" href={`mailto:${c.email}`}>{c.email}</a></p>
            </div>
            <Photo src="/images/guru-teaching.jpg" alt="The guru correcting a student's posture in the studio" className="mt-10 hidden aspect-[3/4] w-full max-w-xs object-cover md:block" />
          </div>
        </aside>
      </section>
    </>
  );
}
