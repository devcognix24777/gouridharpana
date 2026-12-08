import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { marked } from 'marked';

export interface Post {
  slug: string;
  title: string;
  date: string;
  category: string;
  author: string;
  excerpt: string;
  cover?: string;
  coverAlt?: string;
  html: string;
}

const dir = path.join(process.cwd(), 'content', 'blog');

export const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export function getPosts(): Post[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md') || f.endsWith('.mdx'))
    .map((file): Post | null => {
      const raw = fs.readFileSync(path.join(dir, file), 'utf8');
      const { data, content } = matter(raw);
      if (data.draft === true) return null;
      return {
        slug: file.replace(/\.mdx?$/, ''),
        title: String(data.title ?? 'Untitled'),
        date: String(data.date ?? ''),
        category: String(data.category ?? 'General'),
        author: String(data.author ?? 'Gouridharpana Academy'),
        excerpt: String(data.excerpt ?? ''),
        cover: data.cover ? String(data.cover) : undefined,
        coverAlt: data.coverAlt ? String(data.coverAlt) : '',
        html: marked.parse(content, { async: false }) as string,
      };
    })
    .filter((p): p is Post => p !== null)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

/** Categories always shown in the Knowledge Centre, plus any used by posts. */
export const baseCategories = ['Mohiniyattam', 'Bharatanatyam', 'Technique', 'Music', 'Academy news'];

export function getCategories(): string[] {
  const used = getPosts().map((p) => p.category);
  return Array.from(new Set([...baseCategories, ...used]));
}
