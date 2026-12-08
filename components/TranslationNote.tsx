import type { Dictionary, Locale } from '@/lib/i18n';

/** On Malayalam and Hindi pages, notes that long-form text is still in English. */
export function TranslationNote({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  if (locale === 'en' || !dict.common.translationNote) return null;
  return (
    <div className="container-x">
      <p className="mt-6 border-l-2 border-gold pl-4 text-[0.9rem] text-muted">{dict.common.translationNote}</p>
    </div>
  );
}
