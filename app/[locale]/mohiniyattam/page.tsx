import { getDictionary, type Locale } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';
import { getPosts } from '@/lib/blog';
import { DanceFormPage } from '@/components/DanceFormPage';

export const generateMetadata = ({ params }: { params: Promise<{ locale: string }> }) => pageMetadata(params, 'mohiniyattam', 'mohiniyattam', '/images/guru-performance.jpg');

const sections = [
  {
    id: 'lasya',
    title: 'Lasya: the dance of the enchantress',
    body: (
      <>
        <p>
          Mohiniyattam is the classical solo dance of Kerala, traditionally performed by women. Its name is usually explained as <em>Mohini</em>, the
          enchantress (a form taken by Lord Vishnu in Hindu mythology), and <em>attam</em>, dance.
        </p>
        <p>
          Indian dance theory distinguishes <em>tandava</em>, the vigorous aspect of dance, from <em>lasya</em>, its gentle and graceful aspect.
          Mohiniyattam is among the purest expressions of lasya: its movements are soft and rounded, the body sways gently, and transitions are unhurried.
        </p>
      </>
    ),
  },
  {
    id: 'history',
    title: 'A short history',
    body: (
      <>
        <p>
          Mohiniyattam took its classical shape in the nineteenth century, when it received patronage at the court of Travancore during the reign of
          Maharaja Swathi Thirunal, himself a celebrated composer.
        </p>
        <p>
          By the early twentieth century the dance had declined. The poet Vallathol Narayana Menon championed its revival and in 1930 founded Kerala
          Kalamandalam, where Mohiniyattam has since been taught to generations of dancers.
        </p>
      </>
    ),
  },
  {
    id: 'three-aspects',
    title: 'Nritta, nritya and natya',
    body: (
      <>
        <p>Like other classical forms, Mohiniyattam brings together three aspects of dance:</p>
        <ul>
          <li><strong>Nritta</strong>, pure dance: rhythmic movement made for its own beauty.</li>
          <li><strong>Nritya</strong>, expressive dance that interprets the words and feeling of a song.</li>
          <li><strong>Natya</strong>, the dramatic element, in which the dancer portrays characters and stories.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'adavus',
    title: 'Adavus and technique',
    body: (
      <>
        <p>
          The basic units of movement are the <em>adavus</em>. In Mohiniyattam they are commonly grouped into four families: <em>taganam</em>,{' '}
          <em>jaganam</em>, <em>dhaganam</em> and <em>sammishram</em>.
        </p>
        <p>
          The knees stay gently bent, the torso is supple, and movement travels in curves rather than straight lines. Footwork is soft, and the
          stamping heard in some other forms is restrained.
        </p>
      </>
    ),
  },
  {
    id: 'mudras',
    title: 'Mudras',
    body: (
      <p>
        Hand gestures follow the Kerala tradition associated with the text <em>Hastalakshana Deepika</em>, which describes 24 basic mudras. Joined with
        the eyes and face, they allow the dancer to depict characters, objects and scenes, and to narrate a story.
      </p>
    ),
  },
  {
    id: 'abhinaya',
    title: 'Abhinaya',
    body: (
      <p>
        Abhinaya is the art of expression. Slow, lyrical pieces give the Mohiniyattam dancer time to dwell on a single feeling and let it unfold in the
        eyes and face. Themes are often devotional and romantic, frequently drawn from the stories of Krishna.
      </p>
    ),
  },
  {
    id: 'music',
    title: 'Music',
    body: (
      <p>
        Mohiniyattam is danced to Carnatic music, sung in a style influenced by <em>sopana sangeetham</em>, the music of Kerala&apos;s temples. Lyrics are
        often in Manipravalam, a blend of Malayalam and Sanskrit. The ensemble usually includes vocal, mridangam, the <em>edakka</em> (Kerala&apos;s
        hourglass drum) and cymbals, sometimes with violin, veena or flute.
      </p>
    ),
  },
  {
    id: 'costume',
    title: 'Costume',
    body: (
      <p>
        The costume is drawn from Kerala&apos;s traditional dress: an off-white or cream sari with a gold border, the colours of <em>kasavu</em> cloth.
        The hair is gathered in a rounded bun worn to the left side and adorned with jasmine. Temple jewellery and ankle bells complete the costume.
      </p>
    ),
  },
  {
    id: 'repertoire',
    title: 'Repertoire',
    body: (
      <>
        <p>A Mohiniyattam recital traditionally draws on a sequence of items, among them:</p>
        <ul>
          <li><strong>Cholkettu</strong>, an invocatory piece</li>
          <li><strong>Jathiswaram</strong>, a pure dance piece</li>
          <li><strong>Varnam</strong>, the long central piece combining rhythm and expression</li>
          <li><strong>Padam</strong>, a slow piece devoted to expression</li>
          <li><strong>Thillana</strong>, a brisk finale of pure dance</li>
        </ul>
        <p>Other items such as <em>saptham</em> and <em>slokam</em> are also performed.</p>
      </>
    ),
  },
];

export default async function Mohiniyattam({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const posts = getPosts().filter((p) => p.category === 'Mohiniyattam' || p.category === 'Technique');
  return (
    <DanceFormPage
      locale={locale}
      dict={getDictionary(locale)}
      pageKey="mohiniyattam"
      native="മോഹിനിയാട്ടം"
      nativeLang="ml"
      heroImage="/images/guru-performance.jpg"
      heroAlt="The founder in full Mohiniyattam costume, in a stage pose"
      bandImage="/images/guru-stage-hero.jpg"
      bandAlt="A Mohiniyattam dancer on stage before a red mural (photograph: Sharath Photography)"
      sections={sections}
      splitAt={4}
      posts={posts}
    />
  );
}
