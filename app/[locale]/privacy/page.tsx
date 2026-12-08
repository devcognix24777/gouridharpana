import { getDictionary, type Locale } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site';
import { PageHero } from '@/components/PageHero';

export const generateMetadata = ({ params }: { params: Promise<{ locale: string }> }) => pageMetadata(params, 'privacy', 'privacy');

export default async function Privacy({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const d = getDictionary(locale);
  const p = d.pages.privacy;
  const e = siteConfig.contact.email;
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} intro={p.intro} note="Draft for the academy to review. Last updated December 2026." />
      <div className="container-x py-16">
        <div className="prose-academy" lang="en">
          <h2>Who we are</h2>
          <p>This website belongs to {siteConfig.name}. You can contact us at <a href={`mailto:${e}`}>{e}</a> or {siteConfig.contact.phone}.</p>
          <h2>What this website collects</h2>
          <p>
            This website does not use accounts, advertising or tracking cookies. The admission and contact forms do not store anything on this website.
            When you submit a form, your details are put into a WhatsApp message or an email that you send to the academy yourself. If the academy later
            connects the forms to an online form service, your details will be sent to the academy through that service, and this policy will name it.
          </p>
          <h2>Embedded content</h2>
          <p>
            Videos from Instagram and Facebook, and maps from Google Maps, are loaded from those services. Videos load only when you press play. Those
            services may collect information under their own privacy policies.
          </p>
          <h2>How the academy uses your details</h2>
          <p>
            The academy uses the details you send only to respond to your enquiry, to process an admission, and to contact you about classes. The academy
            does not sell your details. Photographs and documents you send for admission are used only for that purpose.
          </p>
          <h2>Children</h2>
          <p>For students under 18, a parent or guardian should complete the admission form.</p>
          <h2>Your choices</h2>
          <p>You can ask the academy to see, correct or delete the details it holds about you by writing to <a href={`mailto:${e}`}>{e}</a>.</p>
        </div>
      </div>
    </>
  );
}
