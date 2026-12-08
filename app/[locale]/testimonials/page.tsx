import { getDictionary, type Locale } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';
import { testimonials } from '@/lib/site';
import { PageHero } from '@/components/PageHero';
import { TestimonialsList } from '@/components/Collections';
import { CtaBand } from '@/components/CtaBand';

export const generateMetadata = ({ params }: { params: Promise<{ locale: string }> }) => pageMetadata(params, 'testimonials', 'testimonials');

export default async function Testimonials({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const d = getDictionary(locale);
  const p = d.pages.testimonials;
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} intro={p.intro} />
      <section className="container-x py-16 md:py-24">
        <TestimonialsList items={testimonials} dict={d} />
      </section>
      <CtaBand locale={locale} dict={d} />
    </>
  );
}
