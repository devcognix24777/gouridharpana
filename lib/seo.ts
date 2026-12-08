import type { Metadata } from 'next';
import { locales, localeMeta, type Locale, getDictionary } from './i18n';
import { SITE_URL, asset, SITE_ORIGIN } from './site';

/** path is the route after the locale, e.g. '' or 'about' or 'courses/beginner' */
export function pageUrl(locale: Locale, path: string) {
  const clean = path.replace(/^\/|\/$/g, '');
  return `${SITE_URL}/${locale}/${clean ? `${clean}/` : ''}`;
}

export function buildMetadata(opts: {
  locale: Locale;
  path: string;
  title?: string;
  description?: string;
  image?: string;
  type?: 'website' | 'article';
}): Metadata {
  const dict = getDictionary(opts.locale);
  const title = opts.title ? `${opts.title} | ${dict.home.heroTitle}` : dict.meta.siteTitle;
  const description = opts.description ?? dict.meta.siteDescription;
  const url = pageUrl(opts.locale, opts.path);
  const image = `${SITE_ORIGIN}${asset(opts.image ?? '/images/guru-stage-hero.jpg')}`;
  const languages: Record<string, string> = {};
  for (const l of locales) languages[localeMeta[l].htmlLang] = pageUrl(l, opts.path);
  languages['x-default'] = pageUrl('en', opts.path);
  return {
    title,
    description,
    alternates: { canonical: url, languages },
    openGraph: {
      title,
      description,
      url,
      siteName: dict.home.heroTitle,
      locale: localeMeta[opts.locale].ogLocale,
      type: opts.type ?? 'website',
      images: [{ url: image }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}

type PageKey = keyof ReturnType<typeof getDictionary>['pages'];

/** Metadata for a standard page whose title/intro live in the dictionary. */
export async function pageMetadata(params: Promise<{ locale: string }>, key: PageKey, path: string, image?: string): Promise<Metadata> {
  const { locale } = await params;
  const l = (locales as readonly string[]).includes(locale) ? (locale as Locale) : 'en';
  const p = getDictionary(l).pages[key];
  return buildMetadata({ locale: l, path, title: p.title, description: p.intro, image });
}
