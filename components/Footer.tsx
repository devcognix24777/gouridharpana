import Link from 'next/link';
import type { Dictionary, Locale } from '@/lib/i18n';
import { siteConfig, whatsappLink } from '@/lib/site';
import { KasavuRule, TempleArch } from './Motifs';
import { Newsletter } from './Newsletter';

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const href = (p: string) => `/${locale}/${p ? `${p}/` : ''}`;
  const c = siteConfig.contact;
  const explore: [keyof Dictionary['nav'], string][] = [
    ['about', 'about'], ['guru', 'guru'], ['mohiniyattam', 'mohiniyattam'], ['bharatanatyam', 'bharatanatyam'],
    ['courses', 'courses'], ['admissions', 'admissions'], ['gallery', 'gallery'], ['performances', 'performances'],
    ['events', 'events'], ['achievements', 'achievements'], ['testimonials', 'testimonials'], ['blog', 'blog'], ['contact', 'contact'],
  ];
  return (
    <footer className="on-dark relative mt-0 overflow-hidden bg-maroon-deep text-ivory">
      <KasavuRule tone="gold" className="opacity-80" />
      <TempleArch className="pointer-events-none absolute -right-10 bottom-0 w-[34rem] max-w-[90vw] text-gold/15" />
      <div className="container-x relative grid gap-14 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-5">
          <p className="font-display text-4xl leading-none md:text-5xl">Gouridharpana</p>
          <p className="mt-2 text-[0.7rem] uppercase tracking-[0.32em] text-gold-light">Dance Academy</p>
          <p className="mt-6 max-w-sm text-ivory/80">{dict.footer.about}</p>
          <p className="mt-6 font-display text-xl italic text-gold-light">{siteConfig.tagline}</p>
          <div className="mt-10 max-w-md">
            <Newsletter dict={dict} />
          </div>
        </div>
        <div className="grid gap-10 sm:grid-cols-2 md:col-span-7 md:grid-cols-3">
          <div>
            <p className="eyebrow on-dark">{dict.footer.centres}</p>
            <address className="mt-4 space-y-5 not-italic text-[0.92rem] text-ivory/85">
              {siteConfig.centres.map((ce) => (
                <p key={ce.name}>
                  <span className="block text-ivory">{ce.locality}</span>
                  {ce.street}
                  {ce.postalCode ? `, ${ce.locality} ${ce.postalCode}` : `, ${ce.locality}`}
                </p>
              ))}
            </address>
            <p className="eyebrow on-dark mt-8">{dict.footer.timings}</p>
            <p className="mt-2 text-[0.92rem] text-ivory/85">{dict.common.onEnquiry}</p>
          </div>
          <div>
            <p className="eyebrow on-dark">{dict.footer.reach}</p>
            <ul className="mt-4 space-y-2 text-[0.92rem] text-ivory/85">
              <li><a className="link-line" href={`tel:${c.phoneHref}`}>{c.phone}</a></li>
              <li><a className="link-line" href={`tel:${c.landlineHref}`}>{c.landline}</a></li>
              <li><a className="link-line" href={whatsappLink()} target="_blank" rel="noopener noreferrer">{dict.cta.whatsapp}</a></li>
              <li><a className="link-line break-all" href={`mailto:${c.email}`}>{c.email}</a></li>
            </ul>
            <p className="eyebrow on-dark mt-8">{dict.footer.follow}</p>
            <ul className="mt-4 space-y-2 text-[0.92rem] text-ivory/85">
              <li><a className="link-line" href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer">{siteConfig.social.instagramHandle}</a></li>
              <li><a className="link-line" href={siteConfig.founder.instagram} target="_blank" rel="noopener noreferrer">{siteConfig.founder.instagramHandle}</a></li>
            </ul>
          </div>
          <nav aria-label={dict.footer.explore}>
            <p className="eyebrow on-dark">{dict.footer.explore}</p>
            <ul className="mt-4 space-y-1.5 text-[0.92rem] text-ivory/85">
              {explore.map(([k, p]) => (
                <li key={k}><Link className="link-line" href={href(p)}>{dict.nav[k]}</Link></li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
      <div className="container-x relative flex flex-col gap-3 border-t border-ivory/15 py-6 text-[0.8rem] text-ivory/70 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} {dict.footer.rights}. {dict.footer.credits}</p>
        <p className="flex gap-5">
          <Link className="link-line" href={href('privacy')}>{dict.nav.privacy}</Link>
          <Link className="link-line" href={href('terms')}>{dict.nav.terms}</Link>
        </p>
      </div>
    </footer>
  );
}
