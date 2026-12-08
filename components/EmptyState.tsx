import { KolamMark } from './Motifs';

/** Shown when a CMS collection has no entries yet. Never shows placeholder or invented content. */
export function EmptyState({ title, body, children, tone = 'light' }: { title: string; body?: string; children?: React.ReactNode; tone?: 'light' | 'dark' }) {
  const dark = tone === 'dark';
  return (
    <div
      className={`relative flex flex-col items-start gap-4 border px-6 py-10 md:flex-row md:items-center md:gap-8 md:px-10 ${
        dark ? 'border-gold/40 text-ivory' : 'border-sand bg-cream/40 text-ink'
      }`}
      role="status"
    >
      <KolamMark size={48} className={dark ? 'shrink-0 text-gold-light' : 'shrink-0 text-gold'} />
      <div className="max-w-xl">
        <p className={`font-display text-2xl md:text-3xl ${dark ? 'text-ivory' : 'text-maroon'}`}>{title}</p>
        {body && <p className={`mt-2 text-[0.95rem] ${dark ? 'text-ivory/80' : 'text-muted'}`}>{body}</p>}
        {children && <div className="mt-5 flex flex-wrap gap-3">{children}</div>}
      </div>
    </div>
  );
}
