import en from '@/dictionaries/en.json';
import ml from '@/dictionaries/ml.json';
import hi from '@/dictionaries/hi.json';

export const locales = ['en', 'ml', 'hi'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export const localeMeta: Record<Locale, { label: string; short: string; htmlLang: string; ogLocale: string }> = {
  en: { label: 'English', short: 'EN', htmlLang: 'en', ogLocale: 'en_IN' },
  ml: { label: 'മലയാളം', short: 'മല', htmlLang: 'ml', ogLocale: 'ml_IN' },
  hi: { label: 'हिन्दी', short: 'हि', htmlLang: 'hi', ogLocale: 'hi_IN' },
};

export type Dictionary = typeof en;

type AnyObj = Record<string, unknown>;
function merge(base: AnyObj, over: AnyObj): AnyObj {
  const out: AnyObj = { ...base };
  for (const [k, v] of Object.entries(over)) {
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      out[k] = merge((base[k] as AnyObj) ?? {}, v as AnyObj);
    } else if (typeof v === 'string' && v.length === 0) {
      // keep the English fallback for empty strings, except intentional blanks
      out[k] = k === 'translationNote' ? v : base[k];
    } else {
      out[k] = v;
    }
  }
  return out;
}

const dictionaries: Record<Locale, Dictionary> = {
  en,
  // Malayalam and Hindi fall back to English for any key not yet translated.
  ml: merge(en as AnyObj, ml as AnyObj) as Dictionary,
  hi: merge(en as AnyObj, hi as AnyObj) as Dictionary,
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function getDictionary(locale: string): Dictionary {
  return dictionaries[isLocale(locale) ? locale : defaultLocale];
}
