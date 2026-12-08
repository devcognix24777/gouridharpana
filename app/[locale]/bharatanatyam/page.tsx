import { getDictionary, type Locale } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';
import { getPosts } from '@/lib/blog';
import { DanceFormPage } from '@/components/DanceFormPage';

export const generateMetadata = ({ params }: { params: Promise<{ locale: string }> }) => pageMetadata(params, 'bharatanatyam', 'bharatanatyam', '/images/guru-portrait-salangai.jpg');

const sections = [
  {
    id: 'origins',
    title: 'Origins',
    body: (
      <>
        <p>
          Bharatanatyam is the classical dance of Tamil Nadu. It developed in the region&apos;s temples and courts and draws on principles set out in
          the <em>Natya Shastra</em>, the ancient Sanskrit treatise on performance.
        </p>
        <p>
          The repertoire as it is danced today owes much to the Thanjavur Quartet, four brothers who organised and composed for the dance in the early
          nineteenth century. In the twentieth century the form, then widely known as <em>sadir</em>, was revived and brought to the public stage by
          figures such as E. Krishna Iyer and Rukmini Devi Arundale, who founded Kalakshetra in Chennai in 1936.
        </p>
      </>
    ),
  },
  {
    id: 'three-aspects',
    title: 'Nritta, nritya and natya',
    body: (
      <ul>
        <li><strong>Nritta</strong> is pure dance, showing precision, line and rhythm without telling a story.</li>
        <li><strong>Nritya</strong> is expressive dance, interpreting the meaning of a song through gesture and expression.</li>
        <li><strong>Natya</strong> is drama: the dancer becomes the characters of a story.</li>
      </ul>
    ),
  },
  {
    id: 'adavus',
    title: 'Araimandi and adavus',
    body: (
      <p>
        Much of Bharatanatyam is danced in <em>araimandi</em>, a half-seated position with the knees turned out, which gives the form its strong,
        geometric lines. Movement is built from <em>adavus</em>, units that combine positions of the feet, legs, arms and body in time with spoken
        rhythmic syllables. Students learn them in families and practise them for years.
      </p>
    ),
  },
  {
    id: 'hastas',
    title: 'Hastas',
    body: (
      <p>
        Hand gestures (<em>hastas</em> or <em>mudras</em>) are central to both pure and expressive dance. A widely used reference is the{' '}
        <em>Abhinaya Darpana</em> of Nandikeshvara, which describes single-hand (<em>asamyuta</em>) and combined-hand (<em>samyuta</em>) gestures and
        their many uses.
      </p>
    ),
  },
  {
    id: 'abhinaya',
    title: 'Abhinaya',
    body: (
      <>
        <p>Expression is traditionally described in four parts:</p>
        <ul>
          <li><strong>Angika</strong>, through the body, hands and face</li>
          <li><strong>Vachika</strong>, through words and song</li>
          <li><strong>Aharya</strong>, through costume and make-up</li>
          <li><strong>Sattvika</strong>, through inner feeling</li>
        </ul>
      </>
    ),
  },
  {
    id: 'margam',
    title: 'The margam',
    body: (
      <>
        <p>A traditional solo recital follows a sequence called the <em>margam</em>:</p>
        <ol>
          <li><strong>Alarippu</strong>, an invocatory piece of pure dance</li>
          <li><strong>Jatiswaram</strong>, pure dance set to melody</li>
          <li><strong>Shabdam</strong>, the first item with words and expression</li>
          <li><strong>Varnam</strong>, the long central piece</li>
          <li><strong>Padam</strong> and <strong>Javali</strong>, lyrical pieces of abhinaya</li>
          <li><strong>Tillana</strong>, a joyful finale of pure dance, followed by a closing prayer</li>
        </ol>
      </>
    ),
  },
  {
    id: 'music',
    title: 'Music',
    body: (
      <p>
        Bharatanatyam is performed to Carnatic music. The <em>nattuvanar</em> conducts the performance, reciting rhythmic syllables and playing small
        cymbals, alongside vocal, mridangam and often violin, flute or veena.
      </p>
    ),
  },
  {
    id: 'costume',
    title: 'Costume',
    body: (
      <p>
        Dancers wear a tailored silk costume with pleated fans that open in the half-seated position, temple jewellery and ankle bells, with the hands
        and feet outlined in red.
      </p>
    ),
  },
];

export default async function Bharatanatyam({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const posts = getPosts().filter((p) => p.category === 'Bharatanatyam' || p.category === 'Technique');
  return (
    <DanceFormPage
      locale={locale}
      dict={getDictionary(locale)}
      pageKey="bharatanatyam"
      native="பரதநாட்டியம்"
      nativeLang="ta"
      heroImage="/images/guru-portrait-salangai.jpg"
      heroAlt="Salangai, the ankle bells worn by classical dancers"
      bandImage="/images/watch-temple-stage.jpg"
      bandAlt="Dr. Kalamandalam Dhanusha Sanyal performing on a stage in Thrissur"
      sections={sections}
      splitAt={4}
      posts={posts}
    />
  );
}
