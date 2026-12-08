import Link from 'next/link';
import type { Dictionary, Locale } from '@/lib/i18n';
import { KasavuRule } from './Motifs';

export function CtaBand({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section className="on-dark bg-maroon text-ivory">
      <KasavuRule tone="light" />
      <div className="container-x flex flex-col gap-8 py-16 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="eyebrow on-dark">{dict.home.admissionEyebrow}</p>
          <p className="mt-3 max-w-xl font-display text-4xl md:text-5xl">{dict.home.admissionTitle}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href={`/${locale}/admissions/`} className="btn btn-gold">{dict.cta.apply}</Link>
          <Link href={`/${locale}/courses/`} className="btn btn-light">{dict.cta.viewCourses}</Link>
        </div>
      </div>
    </section>
  );
}
