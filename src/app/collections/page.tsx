import Link from 'next/link';
import { CATEGORIES, PRODUCTS } from '@/data/products';
import { Img } from '@/components/Img';
import { Crumbs, PageHead } from '@/components/Page';
import { meta } from '@/lib/meta';
export const metadata = meta('Collections', 'Explore AVENOR by silhouette: sneakers, formal shoes, loafers, sandals, heels, slides and boots.', '/collections');
export default function Page() {
  return (
    <>
      <Crumbs trail={[['Collections', '/collections']]} />
      <PageHead eyebrow="By silhouette" title="The" mark="collections." />
      <div className="wrap section tiles">{CATEGORIES.map((c) => { const list = PRODUCTS.filter((p) => p.categories.includes(c.slug)); return (
        <Link key={c.slug} href={`/category/${c.slug}`} className="tile" data-reveal><Img name={list[0].variants[0].image} alt="" sizes="(max-width: 700px) 92vw, 45vw" /><span><h2 className="display display--m">{c.name}</h2><small>{list.length} {list.length === 1 ? 'style' : 'styles'}</small></span></Link>
      ); })}</div>
    </>
  );
}
