import Link from 'next/link';
import { Img } from '@/components/Img';
import { Crumbs } from '@/components/Page';
import { Arrow, Finale } from '@/components/Sections';
import { meta } from '@/lib/meta';

export const metadata = meta('Our Story', 'The thinking behind AVENOR: quiet design, considered fit and footwear for everyday movement.', '/story', '/img/duo-1344.webp');

const CHAPTERS = [
  { image: 'craft', alt: 'Hands finishing a brown penny loafer at a workbench', label: 'The shape', title: 'It begins with a line.', text: 'Before colour or finish comes silhouette. A low court profile, a long pointed toe, a rounded loafer: each is chosen to look composed from every angle.' },
  { image: 'arrivals', alt: 'Heels, sneakers, loafers and sandals arranged on travertine blocks', label: 'The edit', title: 'Fewer pairs, chosen well.', text: 'Our collection is deliberately tight. Sneakers, formal shoes, loafers, sandals, heels, slides and boots, each with a clear place in a wardrobe.' },
  { image: 'story', alt: 'Brown lace-up shoes mid-stride across sunlit stone', label: 'The wear', title: 'Made to be worn.', text: 'The pair you reach for most deserves the most thought. We design around ordinary days, because that is where shoes actually live.' },
];
const VALUES = [['Design', 'Restraint over noise. Every detail needs a reason.'], ['Comfort', 'Fit is explained before anything goes in your bag.'], ['Intelligence', 'Search, filters and a fit finder that save you time.']];

export default function Page() {
  return (
    <>
      <Crumbs trail={[['Our Story', '/story']]} />
      <header className="panel storyhero">
        <Img name="duo" alt="Two people in neutral tailoring leaning against a stone column" sizes="(max-width: 800px) 200vw, 100vw" eager />
        <div><p className="eyebrow">Our Story</p><h1 className="display display--xxl">Smart <span className="mark">comfort.</span></h1></div>
      </header>

      <section className="panel manifesto" data-reveal>
        <p className="eyebrow">What we believe</p>
        <p className="manifesto__text">Good footwear should feel <em>calm</em>. It holds its shape, goes with your day and never asks for attention it has not earned.</p>
      </section>

      <div className="section wrap chapters">
        {CHAPTERS.map((c, i) => (
          <section key={c.label} className="chapter" data-reveal>
            <figure><Img name={c.image} alt={c.alt} sizes="(max-width: 800px) 92vw, 55vw" /></figure>
            <div><span className="chapter__n">{String(i + 1).padStart(2, '0')}</span><p className="eyebrow">{c.label}</p><h2 className="display display--l">{c.title}</h2><p>{c.text}</p></div>
          </section>
        ))}
      </div>

      <section className="panel values" aria-labelledby="values-h">
        <h2 id="values-h" className="display display--l">Three ideas we keep.</h2>
        <ul>{VALUES.map(([t, d]) => <li key={t} data-reveal><h3>{t}</h3><p>{d}</p></li>)}</ul>
        <Link href="/collections" className="btn btn--citron">View the Collections <Arrow /></Link>
      </section>

      <Finale />
    </>
  );
}
