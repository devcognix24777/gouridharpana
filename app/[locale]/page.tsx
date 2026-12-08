import Link from 'next/link';
import type { Metadata } from 'next';
import { getDictionary, type Locale } from '@/lib/i18n';
import { buildMetadata } from '@/lib/seo';
import { siteConfig, events, testimonials, photos, videos, productions, studentAchievements } from '@/lib/site';
import { Hero } from '@/components/Hero';
import { MaskedText, Reveal, Parallax, DrawLine } from '@/components/Motion';
import { KasavuRule, KolamMark, SectionNumber, TempleArch } from '@/components/Motifs';
import { Photo } from '@/components/Photo';
import { VideoEmbed } from '@/components/VideoEmbed';
import { EventsList, TestimonialsList } from '@/components/Collections';
import { EmptyState } from '@/components/EmptyState';
import { JsonLd, founderLd } from '@/components/JsonLd';

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({ locale, path: '' });
}

export default async function Home({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const d = getDictionary(locale);
  const h = d.home;
  const href = (p: string) => `/${locale}/${p ? `${p}/` : ''}`;
  const reels = videos.filter((v) => v.platform === 'instagram');
  const strip = ['/images/guru-teaching.jpg', '/images/watch-temple-stage.jpg', '/images/disciple-vaiga-guruvayur.jpg', '/images/guru-portrait-salangai.jpg', '/images/watch-class.jpg'];

  const why = [
    [h.why1Title, h.why1Body],
    [h.why2Title, h.why2Body],
    [h.why3Title, h.why3Body],
    [h.why4Title, h.why4Body],
  ];

  return (
    <>
      <JsonLd data={founderLd()} />
      <Hero
        eyebrow={h.heroEyebrow}
        tagline={siteConfig.tagline}
        sub={h.heroSub}
        image={siteConfig.hero.image}
        imageAlt={siteConfig.hero.imageAlt}
        credit={siteConfig.hero.imageCredit}
        videoSrc={siteConfig.hero.videoSrc}
        videoPoster={siteConfig.hero.videoPoster}
        primary={{ href: href('admissions'), label: d.cta.apply }}
        secondary={{ href: href('courses'), label: d.cta.viewCourses }}
      />

      {/* 01 Intro: asymmetric statement + inset photo */}
      <section className="container-x py-24 md:py-32" aria-labelledby="intro-title">
        <KasavuRule className="mb-16" />
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <SectionNumber n="i." label={h.introEyebrow} />
            <MaskedText as="h2" text={h.introTitle} className="mt-8 text-4xl text-ink md:text-[3.4rem]" />
          </div>
          <div className="md:col-span-4 md:col-start-9 md:pt-20">
            <Reveal>
              <p className="text-[1.08rem] text-muted">{h.introBody}</p>
              <Link href={href('about')} className="link-line mt-6 inline-block text-[0.85rem] uppercase tracking-[0.16em] text-maroon">
                {d.nav.about} →
              </Link>
            </Reveal>
            <Reveal delay={0.15} className="mt-12">
              <figure className="w-full max-w-[22rem]">
                <Photo src="/images/academy-ensemble.jpg" alt="The founder with Gouridharpana students in Mohiniyattam costume" className="w-full" />
                <figcaption className="mt-2 text-[0.78rem] text-muted">The founder with students of the academy</figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 02 Guru: full-bleed maroon band */}
      <section className="on-dark relative overflow-hidden bg-maroon text-ivory" aria-labelledby="guru-title">
        <TempleArch className="pointer-events-none absolute -left-16 top-10 w-[30rem] text-gold-light/15" />
        <div className="container-x relative grid gap-12 py-24 md:grid-cols-12 md:items-center md:py-28">
          <div className="md:col-span-5">
            <Parallax className="aspect-[4/5] max-w-md" strength={30}>
              <Photo src="/images/guru-portrait-salangai.jpg" alt="Dr. Kalamandalam Dhanusha Sanyal holding her salangai ankle bells" className="h-full w-full object-cover" />
            </Parallax>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <p className="eyebrow on-dark">{h.guruEyebrow}</p>
            <MaskedText as="h2" text={h.guruTitle} className="mt-6 text-5xl md:text-6xl" />
            <Reveal delay={0.2}>
              <p className="mt-8 max-w-lg text-[1.08rem] text-ivory/85">{h.guruBody}</p>
              <dl className="mt-10 grid max-w-lg grid-cols-2 gap-6 border-t border-ivory/20 pt-8">
                <div><dt className="eyebrow on-dark">Kerala Kalamandalam</dt><dd className="mt-1 font-display text-2xl">1997–2001</dd></div>
                <div><dt className="eyebrow on-dark">D.Litt.</dt><dd className="mt-1 font-display text-2xl">2018</dd></div>
              </dl>
              <Link href={href('guru')} className="btn btn-light mt-10">{d.cta.meetGuru}</Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 03 Explore the dance forms: two contrasting rows */}
      <section className="py-24 md:py-32" aria-label={`${h.mohTitle}, ${h.bhaTitle}`}>
        <div className="container-x grid gap-12 md:grid-cols-12 md:items-end">
          <Reveal className="md:col-span-6">
            <Link href={href('mohiniyattam')} className="group block">
              <div className="overflow-hidden">
                <Photo src="/images/guru-performance.jpg" alt="The founder in full Mohiniyattam costume, in a stage pose" className="aspect-[3/4] w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.03]" />
              </div>
            </Link>
          </Reveal>
          <div className="md:col-span-5 md:col-start-8 md:pb-10">
            <p className="font-display text-xl italic text-gold-deep" lang="ml">മോഹിനിയാട്ടം</p>
            <MaskedText as="h2" text={h.mohTitle} className="mt-2 text-5xl text-maroon md:text-7xl" />
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-md text-[1.08rem] text-muted">{h.mohBody}</p>
              <Link href={href('mohiniyattam')} className="btn btn-ghost mt-8">{d.cta.explore}: {h.mohTitle}</Link>
            </Reveal>
          </div>
        </div>

        <div className="container-x mt-28 grid gap-12 md:grid-cols-12 md:items-center">
          <div className="order-2 md:order-1 md:col-span-6">
            <p className="font-display text-xl italic text-gold-deep" lang="ta">பரதநாட்டியம்</p>
            <MaskedText as="h2" text={h.bhaTitle} className="mt-2 text-5xl text-maroon md:text-7xl" />
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-md text-[1.08rem] text-muted">{h.bhaBody}</p>
              <ol className="mt-8 max-w-md divide-y divide-sand border-y border-sand">
                {[
                  ['Nritta', 'pure, rhythmic dance'],
                  ['Nritya', 'expressive dance that interprets a song'],
                  ['Natya', 'the dramatic, storytelling element'],
                ].map(([a, b], i) => (
                  <li key={a} className="flex items-baseline gap-5 py-3">
                    <span className="font-display italic text-gold-deep">0{i + 1}</span>
                    <span><span className="font-display text-xl text-ink">{a}</span> <span className="text-muted">· {b}</span></span>
                  </li>
                ))}
              </ol>
              <Link href={href('bharatanatyam')} className="btn btn-ghost mt-8">{d.cta.explore}: {h.bhaTitle}</Link>
            </Reveal>
          </div>
          <Reveal className="order-1 md:order-2 md:col-span-5 md:col-start-8">
            <Photo src="/images/guru-teaching.jpg" alt="The guru correcting a student's posture in the studio" className="ml-auto aspect-[3/4] w-full max-w-sm object-cover" />
          </Reveal>
        </div>
      </section>

      {/* 04 Why choose: numbered editorial list */}
      <section className="bg-cream/60 py-24 md:py-28" aria-labelledby="why-title">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <SectionNumber n="ii." label={h.whyEyebrow} />
            <h2 id="why-title" className="mt-8 text-4xl text-ink md:text-5xl">{h.whyTitle}</h2>
            <KolamMark size={64} className="mt-10 hidden text-gold md:block" />
          </div>
          <ol className="md:col-span-7 md:col-start-6">
            {why.map(([t, b], i) => (
              <Reveal as="li" key={t} delay={i * 0.06} className="grid grid-cols-[4rem_1fr] gap-4 border-t border-sand py-8 last:border-b">
                <span className="font-display text-4xl leading-none text-bronze">{String(i + 1).padStart(2, '0')}</span>
                <span>
                  <span className="block font-display text-[1.75rem] leading-tight text-maroon">{t}</span>
                  <span className="mt-2 block text-muted">{b}</span>
                </span>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 05 Milestones: the record */}
      <section className="container-x py-24 md:py-32" aria-labelledby="milestones-title">
        <SectionNumber n="iii." label={h.milestonesEyebrow} />
        <h2 id="milestones-title" className="mt-8 max-w-2xl text-4xl md:text-5xl">{h.milestonesTitle}</h2>
        <div className="mt-14 grid gap-12 md:grid-cols-12 md:items-end">
          <Reveal className="md:col-span-7">
            <p className="font-display text-[6.5rem] leading-[0.85] text-maroon sm:text-[9rem] md:text-[11rem]">4,210</p>
            <DrawLine className="mt-6 w-full" />
            <p className="mt-5 max-w-lg text-lg text-ink">{h.recordLabel}</p>
            <p className="mt-2 text-[0.9rem] uppercase tracking-[0.14em] text-gold-deep">{h.recordDetail}</p>
          </Reveal>
          <Reveal delay={0.15} className="md:col-span-4 md:col-start-9">
            <ul className="space-y-5 border-l border-gold pl-6">
              <li><span className="font-display text-3xl text-maroon">1,500+</span><span className="block text-[0.95rem] text-muted">dancers in Daivadasakam, 2018</span></li>
              <li><span className="font-display text-3xl text-maroon">2018</span><span className="block text-[0.95rem] text-muted">Kerala Kalamandalam Award · Ministry of Culture Junior Fellowship · D.Litt.</span></li>
              <li><span className="font-display text-3xl text-maroon">1997–2001</span><span className="block text-[0.95rem] text-muted">Training at Kerala Kalamandalam</span></li>
            </ul>
            <Link href={href('achievements')} className="link-line mt-8 inline-block text-[0.85rem] uppercase tracking-[0.16em] text-maroon">{d.cta.viewAchievements} →</Link>
          </Reveal>
        </div>
      </section>

      {/* 06 Featured performances */}
      <section className="on-dark bg-maroon-deep py-24 text-ivory md:py-28" aria-labelledby="perf-title">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow on-dark">{h.performancesEyebrow}</p>
              <h2 id="perf-title" className="mt-5 text-4xl md:text-6xl">{h.performancesTitle}</h2>
            </div>
            <Link href={href('performances')} className="btn btn-light">{d.cta.viewPerformances}</Link>
          </div>
          <ol className="mt-14 divide-y divide-ivory/15 border-y border-ivory/15">
            {productions.map((p) => (
              <Reveal as="li" key={p.title} className="grid gap-3 py-7 md:grid-cols-12 md:items-baseline">
                <span className="font-display text-3xl italic text-gold-light md:col-span-2">{p.year}</span>
                <span className="font-display text-3xl md:col-span-4">{p.title}</span>
                <span className="text-ivory/80 md:col-span-6">{p.summary}</span>
              </Reveal>
            ))}
          </ol>
          <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 [&_figcaption_span]:text-ivory [&_figcaption_a]:text-gold-light">
            {videos.map((v) => (
              <VideoEmbed key={v.url} {...v} playLabel={d.cta.loadVideo} openLabel={v.platform === 'instagram' ? d.cta.openInstagram : d.cta.openFacebook} />
            ))}
          </div>
        </div>
      </section>

      {/* 07 Student achievements */}
      <section className="container-x py-24 md:py-28" aria-labelledby="students-title">
        <div className="grid gap-12 md:grid-cols-12 md:items-center">
          <Reveal className="md:col-span-4">
            <Photo src="/images/disciple-vaiga-guruvayur.jpg" alt="A disciple of the academy performing Mohiniyattam at Guruvayur Temple" className="aspect-[3/4] w-full max-w-xs object-cover" />
          </Reveal>
          <div className="md:col-span-7 md:col-start-6">
            <SectionNumber n="iv." label={h.studentsEyebrow} />
            <h2 id="students-title" className="mt-8 text-4xl md:text-5xl">{h.studentsTitle}</h2>
            <div className="mt-10">
              {studentAchievements.length ? (
                <ul className="divide-y divide-sand border-y border-sand">
                  {studentAchievements.slice(0, 4).map((s) => (
                    <li key={s.title} className="py-5">
                      <span className="font-display text-2xl text-maroon">{s.title}</span>
                      <span className="block text-muted">{[s.student, s.year].filter(Boolean).join(' · ')}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <EmptyState title={d.empty.studentsTitle} body={d.empty.studentsBody} />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 08 Gallery teaser: staggered strip */}
      <section className="overflow-hidden bg-cream/60 py-24 md:py-28" aria-labelledby="gallery-title">
        <div className="container-x flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">{h.galleryEyebrow}</p>
            <h2 id="gallery-title" className="mt-5 max-w-xl text-4xl md:text-5xl">{h.galleryTitle}</h2>
          </div>
          <Link href={href('gallery')} className="btn btn-ghost">{d.cta.viewGallery}</Link>
        </div>
        <div className="container-x mt-14">
          <ul className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 md:grid md:grid-cols-5 md:items-start md:overflow-visible">
            {strip.map((src, i) => {
              const p = photos.find((x) => x.src === src)!;
              return (
                <Reveal as="li" key={src} delay={i * 0.07} className={`w-[62vw] shrink-0 snap-start md:w-auto ${i % 2 ? 'md:mt-16' : ''}`}>
                  <Photo src={src} alt={p.alt} className="aspect-[3/4] w-full object-cover" />
                  <p className="mt-2 text-[0.8rem] text-muted">{p.caption}</p>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 09 Events */}
      <section className="container-x py-24 md:py-28" aria-labelledby="events-title">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <SectionNumber n="v." label={h.eventsEyebrow} />
            <h2 id="events-title" className="mt-8 text-4xl md:text-5xl">{h.eventsTitle}</h2>
          </div>
          <div className="md:col-span-8">
            <EventsList events={events} dict={d} locale={locale} limit={3} />
          </div>
        </div>
      </section>

      {/* 10 Testimonials */}
      <section className="container-x pb-24 md:pb-28" aria-labelledby="testimonials-title">
        <KasavuRule className="mb-16" />
        <p className="eyebrow">{h.testimonialsEyebrow}</p>
        <h2 id="testimonials-title" className="mt-5 text-4xl md:text-5xl">{h.testimonialsTitle}</h2>
        <div className="mt-12">
          <TestimonialsList items={testimonials} dict={d} limit={2} />
        </div>
      </section>

      {/* 11 Instagram */}
      <section className="border-t border-sand py-24 md:py-28" aria-labelledby="ig-title">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="eyebrow">{h.instagramEyebrow}</p>
            <h2 id="ig-title" className="mt-5 text-4xl md:text-5xl">{h.instagramTitle}</h2>
            <p className="mt-6 max-w-md text-muted">{h.instagramBody}</p>
            <ul className="mt-10 divide-y divide-sand border-y border-sand">
              <li>
                <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" className="group flex items-baseline justify-between py-5">
                  <span>
                    <span className="block font-display text-2xl text-maroon">{siteConfig.social.instagramHandle}</span>
                    <span className="text-[0.85rem] text-muted">{d.home.heroTitle}</span>
                  </span>
                  <span className="text-maroon transition-transform group-hover:translate-x-1" aria-hidden="true">↗</span>
                </a>
              </li>
              <li>
                <a href={siteConfig.founder.instagram} target="_blank" rel="noopener noreferrer" className="group flex items-baseline justify-between py-5">
                  <span>
                    <span className="block font-display text-2xl text-maroon">{siteConfig.founder.instagramHandle}</span>
                    <span className="text-[0.85rem] text-muted">{siteConfig.founder.name}</span>
                  </span>
                  <span className="text-maroon transition-transform group-hover:translate-x-1" aria-hidden="true">↗</span>
                </a>
              </li>
            </ul>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 md:col-span-6 md:col-start-7">
            {reels.map((v, i) => (
              <div key={v.url} className={i % 2 ? 'sm:mt-16' : ''}>
                <VideoEmbed {...v} playLabel={d.cta.loadVideo} openLabel={d.cta.openInstagram} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12 Admission CTA: Kerala green band */}
      <section className="on-dark relative overflow-hidden bg-green text-ivory" aria-labelledby="admit-title">
        <KasavuRule tone="light" />
        <div className="container-x grid gap-10 py-20 md:grid-cols-12 md:items-center md:py-24">
          <div className="md:col-span-7">
            <p className="eyebrow on-dark">{h.admissionEyebrow}</p>
            <MaskedText as="h2" text={h.admissionTitle} className="mt-5 text-4xl md:text-6xl" />
          </div>
          <Reveal delay={0.15} className="md:col-span-4 md:col-start-9">
            <p className="text-ivory/85">{h.admissionBody}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={href('admissions')} className="btn btn-gold">{d.cta.apply}</Link>
              <Link href={href('contact')} className="btn btn-light">{d.nav.contact}</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
