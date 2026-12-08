import type { MetadataRoute } from 'next';
import { locales } from '@/lib/i18n';
import { courses } from '@/lib/site';
import { getPosts, getCategories, slugify } from '@/lib/blog';
import { pageUrl } from '@/lib/seo';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '', 'about', 'guru', 'mohiniyattam', 'bharatanatyam', 'courses', 'admissions', 'gallery', 'performances', 'events',
    'achievements', 'testimonials', 'blog', 'contact', 'privacy', 'terms',
    ...courses.map((c) => `courses/${c.slug}`),
    ...getPosts().map((p) => `blog/${p.slug}`),
    ...getCategories().map((c) => `blog/category/${slugify(c)}`),
  ];
  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: pageUrl(locale, path),
      changeFrequency: 'monthly' as const,
      priority: path === '' ? 1 : path.includes('/') ? 0.5 : 0.7,
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, pageUrl(l, path)])) },
    })),
  );
}
