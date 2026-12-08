import Link from 'next/link';
import { getDictionary, type Locale } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';
import { siteConfig, milestones } from '@/lib/site';
import { TranslationNote } from '@/components/TranslationNote';
import { Reveal, MaskedText, Parallax, DrawLine } from '@/components/Motion';
import { SectionNumber, KasavuRule, TempleArch } from '@/components/Motifs';
import { Photo } from '@/components/Photo';
import { JsonLd, founderLd } from '@/components/JsonLd';
import { CtaBand } from '@/components/CtaBand';

export const generateMetadata = ({ params }: { params: Promise<{ locale: string }> }) => pageMetadata(params, 'guru', 'guru', '/images/guru-portrait.jpg');

export default async function Guru({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const d = getDictionary(locale);
  const p = d.pages.guru;
  const honours = milestones.filter((m) => m.kind === 'Honour');
  return (
    <>
      <JsonLd data={founderLd()} />
      <section className="relative overflow-hidden">
        <TempleArch className="pointer-events-none absolute right-0 top-6 w-[28rem] max-w-[70vw] text-gold/25" />
        <div className="container-x relative grid gap-12 pb-16 pt-14 md:grid-cols-12 md:items-center md:pt-20">
          <div className="md:col-span-5">
            <Reveal>
              <Photo src="/images/guru-portrait.jpg" alt="Portrait of Dr. Kalamandalam Dhanusha Sanyal in a pink saree" priority className="aspect-square w-full max-w-md object-cover" />
            </Reveal>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <p className="eyebrow">{p.eyebrow}</p>
            <MaskedText as="h1" immediate text={p.title} className="mt-5 text-5xl text-maroon md:text-7xl" />
            <Reveal delay={0.3}><p className="mt-6 max-w-xl text-lg text-muted md:text-xl">{p.intro}</p></Reveal>
          </div>
        </div>
        <div className="container-x"><KasavuRule /></div>
      </section>
      <TranslationNote locale={locale} dict={d} />

      <section className="container-x grid gap-12 py-24 md:grid-cols-12">
        <div className="md:col-span-4">
          <SectionNumber n="i." label="Training" />
          <p className="mt-8 font-display text-6xl text-maroon">1997–2001</p>
          <DrawLine className="mt-4 w-32" />
          <p className="mt-4 text-muted">Kerala Kalamandalam</p>
        </div>
        <Reveal className="prose-academy md:col-span-7 md:col-start-6">
          <p>
            Dr. Kalamandalam Dhanusha Sanyal trained at Kerala Kalamandalam from 1997 to 2001. Founded in 1930 by the poet Vallathol Narayana Menon,
            Kalamandalam is the institution most closely associated with the revival of Mohiniyattam, and a dancer trained there carries its name
            as part of her own. She is a recipient of the Vallathol Scholarship.
          </p>
          <p>
            She went on to found Gouridharpana Dance Academy, where she teaches Mohiniyattam and Bharatanatyam at the academy&apos;s centres in Thrissur
            and Kodungallur and online, including to students in the USA.
          </p>
        </Reveal>
      </section>

      <section className="on-dark bg-maroon-deep py-24 text-ivory">
        <div className="container-x grid gap-12 md:grid-cols-12 md:items-center">
          <div className="md:col-span-6">
            <p className="eyebrow on-dark">Honours</p>
            <h2 className="mt-5 text-4xl md:text-6xl">Recognition for a life in dance</h2>
            <ul className="mt-12 divide-y divide-ivory/15 border-y border-ivory/15">
              {honours.map((h) => (
                <Reveal as="li" key={h.title} className="grid grid-cols-[7.5rem_1fr] gap-4 py-5">
                  <span className="font-display text-2xl italic text-gold-light">{h.year}</span>
                  <span className="text-ivory/90">{h.title}</span>
                </Reveal>
              ))}
            </ul>
          </div>
          <div className="md:col-span-5 md:col-start-8">
            <Parallax className="aspect-[2/3] max-w-sm" strength={30}>
              <Photo src="/images/guru-performance.jpg" alt="The founder in full Mohiniyattam costume, in a stage pose" className="h-full w-full object-cover" />
            </Parallax>
          </div>
        </div>
      </section>

      <section className="container-x grid gap-12 py-24 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <SectionNumber n="ii." label="Choreography" />
          <h2 className="mt-8 text-4xl md:text-5xl">Dance on a grand scale</h2>
          <Reveal className="prose-academy mt-8">
            <p>
              On 18 January 2020, 4,210 dancers performed Mohiniyattam together in Thrissur for 14 minutes and 29 seconds, to Kundalinippattu.
              The performance set the Guinness World Records title for the Largest Mohiniyattam dance. Dr. Dhanusha Sanyal was one of its organisers.
            </p>
            <p>Earlier, in 2018, Daivadasakam brought together more than 1,500 dancers.</p>
          </Reveal>
          <Link href={`/${locale}/achievements/`} className="btn btn-ghost mt-6">{d.cta.viewAchievements}</Link>
        </div>
        <Reveal delay={0.1} className="md:col-span-4 md:col-start-9">
          <figure>
            <Photo src="/images/guru-teaching.jpg" alt="The guru correcting a student's posture in the studio" className="aspect-[3/4] w-full object-cover" />
            <figcaption className="mt-2 text-[0.8rem] text-muted">In the studio</figcaption>
          </figure>
        </Reveal>
      </section>

      <section className="container-x pb-24">
        <div className="flex flex-col gap-4 border-y border-sand py-8 md:flex-row md:items-center md:justify-between">
          <p className="font-display text-2xl text-maroon">Follow {siteConfig.founder.instagramHandle} on Instagram</p>
          <a href={siteConfig.founder.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">{d.cta.followInstagram} ↗</a>
        </div>
      </section>
      <CtaBand locale={locale} dict={d} />
    </>
  );
}
