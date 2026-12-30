import { notFound } from 'next/navigation';
import { CATEGORIES, PRODUCTS, getProduct, inStock } from '@/data/products';
import { SITE_URL } from '@/data/config';
import { Crumbs, JsonLd } from '@/components/Page';
import { ProductView } from '@/components/ProductView';
import { Rail, Recent } from '@/components/Shelves';
import { meta } from '@/lib/meta';

type Props = { params: Promise<{ id: string }> };
export const generateStaticParams = () => PRODUCTS.map((p) => ({ id: p.id }));
export async function generateMetadata({ params }: Props) {
  const p = getProduct((await params).id);
  return p ? meta(`${p.name} ${p.type}`, p.description.slice(0, 158), `/product/${p.id}`, `/img/${p.variants[0].image}-1200.webp`) : {};
}
export default async function Page({ params }: Props) {
  const p = getProduct((await params).id);
  if (!p) notFound();
  const cat = CATEGORIES.find((c) => c.slug === p.categories[0])!;
  const related = PRODUCTS.filter((x) => x.id !== p.id && (x.gender === p.gender || x.categories.some((c) => p.categories.includes(c))))
    .sort((a, b) => Number(b.categories.includes(cat.slug)) - Number(a.categories.includes(cat.slug)) || b.popularity - a.popularity).slice(0, 3);
  return (
    <>
      <Crumbs trail={[[cat.name, `/category/${cat.slug}`], [p.name, `/product/${p.id}`]]} />
      <ProductView key={p.id} id={p.id} />
      <Rail title="You may also like" products={related} />
      <Recent exclude={p.id} />
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Product', name: p.name, description: p.description, sku: p.id, category: cat.name, color: p.variants[0].name, brand: { '@type': 'Brand', name: 'AVENOR' }, image: p.variants.map((v) => `${SITE_URL}/img/${v.image}-1200.webp`),
        offers: { '@type': 'Offer', price: (p.price / 100).toFixed(2), priceCurrency: 'USD', availability: `https://schema.org/${inStock(p) ? 'InStock' : 'OutOfStock'}`, url: `${SITE_URL}/product/${p.id}` } }} />
    </>
  );
}
