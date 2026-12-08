import { getDictionary, type Locale } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';
import { siteConfig, whatsappLink, mapEmbed, mapLink } from '@/lib/site';
import { PageHero } from '@/components/PageHero';
import { ContactForm } from '@/components/ContactForm';
import { Reveal } from '@/components/Motion';
import { SectionNumber } from '@/components/Motifs';

export const generateMetadata = ({ params }: { params: Promise<{ locale: string }> }) => pageMetadata(params, 'contact', 'contact');

export default async function Contact({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const d = getDictionary(locale);
  const p = d.pages.contact;
  const c = siteConfig.contact;
  const methods: [string, string, string, boolean][] = [
    [d.cta.call, c.phone, `tel:${c.phoneHref}`, false],
    [d.cta.whatsapp, c.phone, whatsappLink(), true],
    ['Landline', c.landline, `tel:${c.landlineHref}`, false],
    [d.cta.email, c.email, `mailto:${c.email}`, false],
  ];
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} intro={p.intro} />
      <section className="container-x grid gap-16 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-5">
          <SectionNumber n="i." label={d.footer.reach} />
          <ul className="mt-8 divide-y divide-sand border-y border-sand">
            {methods.map(([label, value, href, ext]) => (
              <li key={label}>
                <a href={href} {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="group flex items-baseline justify-between gap-6 py-5">
                  <span className="eyebrow">{label}</span>
                  <span className="break-all text-right font-display text-2xl text-maroon group-hover:underline">{value}</span>
                </a>
              </li>
            ))}
          </ul>
          <dl className="mt-10 grid grid-cols-2 gap-6 text-[0.95rem]">
            <div><dt className="eyebrow">{d.footer.timings}</dt><dd className="mt-1 italic text-muted">{d.common.onEnquiry}</dd></div>
            <div>
              <dt className="eyebrow">Instagram</dt>
              <dd className="mt-1 space-y-1">
                <a className="link-line block text-maroon" href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer">{siteConfig.social.instagramHandle}</a>
                <a className="link-line block text-maroon" href={siteConfig.founder.instagram} target="_blank" rel="noopener noreferrer">{siteConfig.founder.instagramHandle}</a>
              </dd>
            </div>
          </dl>
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <SectionNumber n="ii." label={d.form.message} />
          <div className="mt-8"><ContactForm dict={d} /></div>
        </div>
      </section>

      <section className="bg-cream/60 py-20" aria-label={d.footer.centres}>
        <div className="container-x grid gap-14 md:grid-cols-2">
          {siteConfig.centres.map((ce, i) => (
            <Reveal key={ce.name} delay={i * 0.1}>
              <p className="eyebrow">{d.footer.centres} · {String(i + 1).padStart(2, '0')}</p>
              <h2 className="mt-3 text-4xl text-maroon">{ce.locality}</h2>
              <address className="mt-3 not-italic text-muted">
                {siteConfig.name}<br />
                {ce.street}<br />
                {ce.locality}{ce.postalCode ? ` ${ce.postalCode}` : ''}, {ce.region}
              </address>
              <div className="mt-6 aspect-[4/3] overflow-hidden border border-sand bg-ivory">
                <iframe
                  title={`Map: ${ce.street}, ${ce.locality}`}
                  src={mapEmbed(ce.mapQuery)}
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <a href={mapLink(ce.mapQuery)} target="_blank" rel="noopener noreferrer" className="link-line mt-3 inline-block text-[0.85rem] uppercase tracking-[0.14em] text-maroon">
                Open in Google Maps ↗
              </a>
            </Reveal>
          ))}
        </div>
        <p className="container-x mt-10 text-[0.85rem] text-muted">Please call before visiting. Map pins are based on the address and should be confirmed by the academy.</p>
      </section>
    </>
  );
}
