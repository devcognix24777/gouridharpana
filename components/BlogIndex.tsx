import Link from 'next/link';
import type { Dictionary, Locale } from '@/lib/i18n';
import type { Post } from '@/lib/blog';
import { slugify } from '@/lib/blog';
import { Reveal } from './Motion';
import { Photo } from './Photo';
import { EmptyState } from './EmptyState';

export function BlogIndex({ locale, dict, posts, categories, active }: { locale: Locale; dict: Dictionary; posts: Post[]; categories: string[]; active?: string }) {
  return (
    <div className="container-x py-14 md:py-20">
      <nav aria-label="Categories" className="mb-12 flex flex-wrap gap-x-6 gap-y-2 border-b border-sand">
        <Link href={`/${locale}/blog/`} aria-current={!active ? 'page' : undefined} className={`-mb-px border-b py-3 text-[0.82rem] uppercase tracking-[0.16em] ${!active ? 'border-maroon text-maroon' : 'border-transparent text-muted hover:text-maroon'}`}>All</Link>
        {categories.map((c) => (
          <Link
            key={c}
            href={`/${locale}/blog/category/${slugify(c)}/`}
            aria-current={active === c ? 'page' : undefined}
            className={`-mb-px border-b py-3 text-[0.82rem] uppercase tracking-[0.16em] ${active === c ? 'border-maroon text-maroon' : 'border-transparent text-muted hover:text-maroon'}`}
          >
            {c}
          </Link>
        ))}
      </nav>
      {posts.length === 0 ? (
        <EmptyState title={dict.empty.postsTitle} body={dict.empty.postsBody} />
      ) : (
        <ol className="divide-y divide-sand border-y border-sand">
          {posts.map((p, i) => (
            <Reveal as="li" key={p.slug}>
              <Link href={`/${locale}/blog/${p.slug}/`} className="group grid gap-6 py-10 md:grid-cols-12 md:items-center">
                <span className="font-display text-xl italic text-bronze md:col-span-1">{String(i + 1).padStart(2, '0')}</span>
                <span className="md:col-span-7">
                  <span className="eyebrow">{p.category}</span>
                  <span className="mt-2 block font-display text-3xl text-ink transition-colors group-hover:text-maroon md:text-4xl">{p.title}</span>
                  <span className="mt-3 block max-w-xl text-muted">{p.excerpt}</span>
                  <span className="mt-3 block text-[0.8rem] text-muted">{p.author}</span>
                </span>
                {p.cover && (
                  <span className="hidden overflow-hidden md:col-span-3 md:col-start-10 md:block">
                    <Photo src={p.cover} alt={p.coverAlt ?? ''} className="aspect-[4/3] w-full object-cover transition-transform duration-[1.2s] group-hover:scale-[1.04]" />
                  </span>
                )}
              </Link>
            </Reveal>
          ))}
        </ol>
      )}
    </div>
  );
}
