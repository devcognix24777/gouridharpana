import { getDictionary, type Locale } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';
import { photos, videos } from '@/lib/site';
import { PageHero } from '@/components/PageHero';
import { Gallery } from '@/components/Gallery';

export const generateMetadata = ({ params }: { params: Promise<{ locale: string }> }) => pageMetadata(params, 'gallery', 'gallery', '/images/watch-temple-stage.jpg');

export default async function GalleryPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const d = getDictionary(locale);
  const p = d.pages.gallery;
  const categories = Array.from(new Set(photos.map((x) => x.category)));
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} intro={p.intro} />
      <section className="container-x py-14 md:py-20">
        <Gallery
          photos={photos}
          videos={videos}
          categories={categories}
          labels={{
            all: 'All',
            videos: 'Videos',
            close: d.nav.close,
            prev: 'Previous photograph',
            next: 'Next photograph',
            play: d.cta.loadVideo,
            openInstagram: d.cta.openInstagram,
            openFacebook: d.cta.openFacebook,
            filter: 'Filter the gallery',
          }}
        />
        <p className="mt-14 max-w-2xl text-[0.85rem] text-muted">
          Videos load from Instagram or Facebook only when you press play. Higher-resolution photographs will be added by the academy.
        </p>
      </section>
    </>
  );
}
