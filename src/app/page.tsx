import Link from 'next/link';
import { Arrow, Finale, Philosophy } from '@/components/Sections';
import { CATEGORIES, PRODUCTS } from '@/data/products';
import { Finder } from '@/components/Finder';
import { Img } from '@/components/Img';
import { Newsletter } from '@/components/Newsletter';
import { ProductCard } from '@/components/ProductCard';
import { Recent } from '@/components/Shelves';
import { meta } from '@/lib/meta';

export const metadata = { ...meta('Smart Comfort — Modern Footwear', 'Move with your own rhythm. AVENOR sneakers, loafers, heels, sandals, boots and slides for men and women, shipped internationally.', '/'), title: { absolute: 'AVENOR — Smart Comfort. Modern Footwear for Men and Women' } };

const COLLECTIONS = ['sneakers', 'formal', 'loafers', 'sandals', 'heels', 'slides', 'boots'].map((slug) => {
  const c = CATEGORIES.find((x) => x.slug === slug)!;
  return { ...c, image: PRODUCTS.find((p) => p.categories.includes(c.slug))!.variants[0].image };
});
const WORDS = ['Smart Comfort', 'Design', 'Comfort', 'Intelligence', 'International shipping', 'Men and Women'];
const CRAFT = [
  ['01', 'Silhouette', 'We begin with the line of the shoe: low and clean on THE COURT, long and pointed on NOIRE.', 'craft', 'A penny loafer being finished by hand at a workbench'],
  ['02', 'Surface', 'Smooth, polished and soft-touch finishes are chosen so colour and light do the decorating.', 'milano-worn', 'Dark brown penny loafers worn with ivory linen trousers'],
  ['03', 'Detail', 'A penny strap, a small buckle, a tonal lace. Few details, each with a reason to be there.', 'arrivals', 'Footwear arranged on stone plinths'],
];

export default function Home() {
  const fresh = [...PRODUCTS].filter((p) => p.flagship).sort((a, b) => b.released.localeCompare(a.released)).slice(0, 3);
  const best = [...PRODUCTS].filter((p) => p.flagship).sort((a, b) => b.popularity - a.popularity);
  return (
    <>
      <section className="hero">
        <Img name="hero" alt="A woman and a man in ivory tailoring standing in a sunlit stone colonnade" sizes="(max-width: 800px) 240vw, 100vw" className="hero__img" eager />
        <div className="wrap hero__content">
          <p className="eyebrow">AVENOR · Smart Comfort.</p>
          <h1 className="hero__title"><span className="l1">Move with</span> <span className="l2">your own</span> <span className="l3 mark">rhythm.</span></h1>
          <p className="hero__copy">Designed for everyday movement. Made to leave a lasting impression.</p>
          <div className="row wrap"><Link href="/shop" className="btn btn--ink">Explore Collection <Arrow /></Link><Link href="/story" className="btn btn--line">Discover AVENOR</Link></div>
        </div>
        <Link href="/finder" className="stamp" aria-label="Find your perfect fit">
          <svg viewBox="0 0 120 120" aria-hidden="true"><path id="ring" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0" fill="none" /><text><textPath href="#ring" textLength="270">FIND YOUR FIT • FIND YOUR FIT •</textPath></text></svg>
          <Arrow />
        </Link>
      </section>

      <div className="ticker" aria-hidden="true"><div>{[...WORDS, ...WORDS].map((w, i) => <span key={i}>{w}<i /></span>)}</div></div>

      <section className="section wrap" aria-labelledby="col-h">
        <div className="head" data-reveal><h2 id="col-h" className="display display--xl">The collections</h2><p>Seven silhouettes, one point of view. Each with its own character.</p></div>
        <ul className="index">
          {COLLECTIONS.map((c, i) => (
            <li key={c.slug}><Link href={`/category/${c.slug}`}>
              <span className="index__n">{String(i + 1).padStart(2, '0')}</span><span className="index__name">{c.name}</span><span className="index__line">{c.line}</span>
              <span className="index__peek"><Img name={c.image} alt="" sizes="180px" /></span><span className="index__go"><Arrow /></span>
            </Link></li>
          ))}
        </ul>
      </section>

      <section className="section wrap" aria-labelledby="new-h">
        <div className="head" data-reveal><h2 id="new-h" className="display display--xl">New <span className="mark">arrivals</span></h2><Link href="/new-arrivals" className="textlink">View all new arrivals <Arrow /></Link></div>
        <div className="grid grid--stagger">{fresh.map((p) => <ProductCard key={p.id} product={p} note="New" />)}</div>
      </section>

      <section className="split" aria-label="Shop by gender">
        {([['men', 'For him', 'Sharp, relaxed, ready.', 'A man in charcoal and off-white sneakers against concrete architecture'], ['women', 'For her', 'Lines that move with you.', 'A woman in an ivory coat crossing a sunlit gallery']] as const).map(([g, e, h, alt]) => (
          <Link key={g} href={`/${g}`} className={`split__half split__half--${g}`}>
            <Img name={g} alt={alt} sizes="(max-width: 800px) 200vw, 100vw" />
            <span className="split__text"><span className="eyebrow">{e}</span><span className="display display--l">{h}</span><span className="btn btn--citron">Shop {g} <Arrow /></span></span>
          </Link>
        ))}
      </section>

      <section className="panel smartfit" id="smart-fit" aria-labelledby="fit-h">
        <div className="head"><h2 id="fit-h" className="display display--xl">Find your <span className="mark">perfect fit</span></h2><p>AVENOR Smart Fit: five quick questions, then the pairs that suit you.</p></div>
        <Finder />
      </section>

      <Philosophy />

      <section className="section wrap" aria-labelledby="craft-h">
        <h2 id="craft-h" className="display display--xl" data-reveal>Look closer</h2>
        <div className="stack">
          {CRAFT.map(([n, t, d, img, alt], i) => (
            <article key={n} className={`stack__card stack__card--${i + 1}`}>
              <div><b>{n}</b><h3 className="display display--l">{t}</h3><p>{d}</p></div>
              <Img name={img} alt={alt} sizes="(max-width: 800px) 92vw, 55vw" />
            </article>
          ))}
        </div>
      </section>

      <section className="section wrap" aria-labelledby="best-h">
        <div className="head" data-reveal><h2 id="best-h" className="display display--xl">Best sellers</h2><Link href="/shop?sort=popular" className="textlink">Shop by popularity <Arrow /></Link></div>
        <div className="rail">{best.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      </section>

      <Recent />

      <section className="panel news" aria-labelledby="news-h">
        <div data-reveal>
          <p className="eyebrow">The AVENOR letter</p>
          <h2 id="news-h" className="display display--l">Stay in step.</h2>
          <p>New silhouettes and collection notes, sent only when there is something worth seeing.</p>
        </div>
        <Newsletter />
      </section>

      <Finale />
    </>
  );
}
