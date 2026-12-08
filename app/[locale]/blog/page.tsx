import { getDictionary, type Locale } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';
import { getPosts, getCategories } from '@/lib/blog';
import { PageHero } from '@/components/PageHero';
import { BlogIndex } from '@/components/BlogIndex';

export const generateMetadata = ({ params }: { params: Promise<{ locale: string }> }) => pageMetadata(params, 'blog', 'blog');

export default async function Blog({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const d = getDictionary(locale);
  const p = d.pages.blog;
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} intro={p.intro} />
      <BlogIndex locale={locale} dict={d} posts={getPosts()} categories={getCategories()} />
    </>
  );
}
