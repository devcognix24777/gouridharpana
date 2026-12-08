import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getDictionary, locales, type Locale } from '@/lib/i18n';
import { buildMetadata } from '@/lib/seo';
import { getPosts, getCategories, slugify } from '@/lib/blog';
import { PageHero } from '@/components/PageHero';
import { BlogIndex } from '@/components/BlogIndex';

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => getCategories().map((c) => ({ locale, category: slugify(c) })));
}

const find = (slug: string) => getCategories().find((c) => slugify(c) === slug);

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale; category: string }> }): Promise<Metadata> {
  const { locale, category } = await params;
  const name = find(category) ?? category;
  return buildMetadata({ locale, path: `blog/category/${category}`, title: `${name} · Knowledge Centre`, description: `Articles about ${name} from Gouridharpana Dance Academy.` });
}

export default async function Category({ params }: { params: Promise<{ locale: Locale; category: string }> }) {
  const { locale, category } = await params;
  const name = find(category);
  if (!name) notFound();
  const d = getDictionary(locale);
  return (
    <>
      <PageHero eyebrow={d.pages.blog.title} title={name} />
      <BlogIndex locale={locale} dict={d} posts={getPosts().filter((p) => p.category === name)} categories={getCategories()} active={name} />
    </>
  );
}
