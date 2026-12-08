import { getDictionary, type Locale } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site';
import { PageHero } from '@/components/PageHero';

export const generateMetadata = ({ params }: { params: Promise<{ locale: string }> }) => pageMetadata(params, 'terms', 'terms');

export default async function Terms({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const d = getDictionary(locale);
  const p = d.pages.terms;
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} intro={p.intro} note="Draft for the academy to review. Last updated December 2026." />
      <div className="container-x py-16">
        <div className="prose-academy" lang="en">
          <h2>Information on this website</h2>
          <p>
            The academy keeps the information on this website as accurate as it can. Course details, fees, batch times and event dates are confirmed by
            the academy on enquiry and may change.
          </p>
          <h2>Enquiries and admission</h2>
          <p>
            Submitting the admission form is a request for admission, not a confirmed place. A place is confirmed only when the academy confirms it to
            you directly. Fees, payment terms and class rules are shared by the academy at admission.
          </p>
          <h2>Photographs and videos</h2>
          <p>
            Photographs and videos on this website belong to {siteConfig.name} or to the photographers credited, and may not be reused without permission.
          </p>
          <h2>Links to other websites</h2>
          <p>This website links to Instagram, Facebook, WhatsApp and Google Maps. The academy is not responsible for the content of those services.</p>
          <h2>Contact</h2>
          <p>Questions about these terms can be sent to <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>.</p>
        </div>
      </div>
    </>
  );
}
