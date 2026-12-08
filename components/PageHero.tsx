import { MaskedText, Reveal } from './Motion';
import { KasavuRule } from './Motifs';
import { Photo } from './Photo';

/** Inner-page header. Optional image runs asymmetric to the right. */
export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
  note,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  image?: string;
  imageAlt?: string;
  note?: string;
}) {
  return (
    <section className="relative overflow-hidden">
      <div className={`container-x grid gap-10 pb-14 pt-14 md:pt-20 ${image ? 'md:grid-cols-12 md:items-end' : ''}`}>
        <div className={image ? 'md:col-span-7' : 'max-w-4xl'}>
          <p className="eyebrow">{eyebrow}</p>
          <MaskedText as="h1" immediate text={title} className="mt-5 text-5xl text-maroon md:text-7xl" />
          {intro && (
            <Reveal delay={0.3}>
              <p className="mt-6 max-w-2xl text-lg text-muted md:text-xl">{intro}</p>
            </Reveal>
          )}
          {note && <p className="mt-4 max-w-2xl text-[0.85rem] italic text-muted">{note}</p>}
        </div>
        {image && (
          <Reveal className="md:col-span-5" delay={0.15}>
            <div className="relative ml-auto max-w-sm overflow-hidden md:max-w-md">
              <Photo src={image} alt={imageAlt ?? ''} priority className="aspect-[4/5] w-full object-cover" />
            </div>
          </Reveal>
        )}
      </div>
      <div className="container-x"><KasavuRule /></div>
    </section>
  );
}
