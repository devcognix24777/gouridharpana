import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getDictionary, locales, type Locale } from '@/lib/i18n';
import { buildMetadata, pageUrl } from '@/lib/seo';
import { getPosts, slugify } from '@/lib/blog';
import { siteConfig, SITE_ORIGIN, asset } from '@/lib/site';
import { MaskedText, Reveal } from '@/components/Motion';
import { KasavuRule } from '@/components/Motifs';
import { Photo } from '@/components/Photo';
import { JsonLd } from '@/components/JsonLd';
import { TranslationNote } from '@/components/TranslationNote';
import { CtaBand } from '@/components/CtaBand';

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => getPosts().map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getPosts().find((p) => p.slug === slug);
  if (!post) return {};
  return buildMetadata({ locale, path: `blog/${slug}`, title: post.title, description: post.excerpt, image: post.cover, type: 'article' });
}

export default async function PostPage({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale, slug } = await params;
  const posts = getPosts();
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();
  const d = getDictionary(locale);
  const others = posts.filter((p) => p.slug !== slug).slice(0, 2);
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: post.title,
          description: post.excerpt,
          datePublished: post.date,
          author: { '@type': 'Organization', name: post.author },
          publisher: { '@type': 'Organization', name: siteConfig.name },
          mainEntityOfPage: pageUrl(locale, `blog/${slug}`),
          ...(post.cover ? { image: `${SITE_ORIGIN}${asset(post.cover)}` } : {}),
          inLanguage: 'en',
        }}
      />
      <article>
        <header className="container-x pb-10 pt-14 md:pt-20">
          <nav aria-label="Breadcrumb" className="text-[0.85rem] text-muted">
            <Link href={`/${locale}/blog/`} className="link-line">{d.nav.blog}</Link> <span aria-hidden="true">/</span>{' '}
            <Link href={`/${locale}/blog/category/${slugify(post.category)}/`} className="link-line">{post.category}</Link>
          </nav>
          <div className="mt-10 max-w-4xl">
            <MaskedText as="h1" immediate text={post.title} className="text-5xl text-maroon md:text-7xl" />
            <Reveal delay={0.25}>
              <p className="mt-6 max-w-2xl text-xl text-muted">{post.excerpt}</p>
              <p className="mt-6 text-[0.85rem] uppercase tracking-[0.14em] text-gold-deep">
                {post.author} · <time dateTime={post.date}>{new Date(post.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</time>
              </p>
            </Reveal>
          </div>
          <KasavuRule className="mt-12" />
        </header>
        {locale !== 'en' && <TranslationNote locale={locale} dict={d} />}
        <div className="container-x grid gap-12 pb-24 pt-8 md:grid-cols-12">
          {post.cover && (
            <aside className="md:col-span-4">
              <Photo src={post.cover} alt={post.coverAlt ?? ''} className="w-full max-w-sm md:sticky md:top-28" />
            </aside>
          )}
          <div className={`prose-academy ${post.cover ? 'md:col-span-7 md:col-start-6' : 'md:col-span-8 md:col-start-3'}`} lang="en" dangerouslySetInnerHTML={{ __html: post.html }} />
        </div>
      </article>
      {others.length > 0 && (
        <section className="container-x border-t border-sand py-16">
          <p className="eyebrow">{d.cta.readMore}</p>
          <ul className="mt-6 grid gap-8 md:grid-cols-2">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/${locale}/blog/${o.slug}/`} className="group block">
                  <span className="font-display text-3xl text-ink group-hover:text-maroon">{o.title}</span>
                  <span className="mt-2 block text-muted">{o.excerpt}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      <CtaBand locale={locale} dict={d} />
    </>
  );
}
