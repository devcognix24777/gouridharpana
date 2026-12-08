import { siteConfig, SITE_URL, SITE_ORIGIN, asset } from '@/lib/site';

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}

export function organizationLd() {
  const c = siteConfig.contact;
  return {
    '@context': 'https://schema.org',
    '@type': ['DanceSchool', 'EducationalOrganization'],
    '@id': `${SITE_URL}/#academy`,
    name: siteConfig.name,
    url: `${SITE_URL}/`,
    description: siteConfig.description,
    image: `${SITE_ORIGIN}${asset('/images/guru-stage-hero.jpg')}`,
    email: c.email,
    telephone: [c.phoneHref, c.landlineHref],
    sameAs: [siteConfig.social.instagram],
    founder: { '@id': `${SITE_URL}/#founder` },
    address: siteConfig.centres.map((ce) => ({
      '@type': 'PostalAddress',
      streetAddress: ce.street,
      addressLocality: ce.locality,
      addressRegion: ce.region,
      ...(ce.postalCode ? { postalCode: ce.postalCode } : {}),
      addressCountry: ce.country,
    })),
    location: siteConfig.centres.map((ce) => ({
      '@type': 'Place',
      name: `${siteConfig.name}, ${ce.locality}`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: ce.street,
        addressLocality: ce.locality,
        addressRegion: ce.region,
        ...(ce.postalCode ? { postalCode: ce.postalCode } : {}),
        addressCountry: ce.country,
      },
    })),
  };
}

export function founderLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE_URL}/#founder`,
    name: siteConfig.founder.name,
    jobTitle: 'Founder & Guru, Gouridharpana Dance Academy',
    image: `${SITE_ORIGIN}${asset('/images/guru-portrait.jpg')}`,
    sameAs: [siteConfig.founder.instagram],
    alumniOf: { '@type': 'EducationalOrganization', name: 'Kerala Kalamandalam' },
    worksFor: { '@id': `${SITE_URL}/#academy` },
    knowsAbout: ['Mohiniyattam', 'Bharatanatyam'],
    award: [
      'Kerala Kalamandalam Award (2018)',
      'Junior Fellowship, Ministry of Culture, Government of India (2018)',
      'Vallathol Scholarship',
      'D.Litt. (2018)',
    ],
  };
}
