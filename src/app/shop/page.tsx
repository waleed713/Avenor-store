import { Catalogue } from '@/components/Catalogue';
import { Crumbs, PageHead } from '@/components/Page';
import { Recent } from '@/components/Shelves';
import { meta } from '@/lib/meta';

export const metadata = meta('Shop All Footwear', 'Browse every AVENOR style. Filter by gender, category, EU size, colour, price and availability.', '/shop');

export default async function Shop({ searchParams }: { searchParams: Promise<{ q?: string | string[]; sort?: string }> }) {
  const sp = await searchParams;
  const q = typeof sp.q === 'string' ? sp.q.slice(0, 60) : '';
  const sort = sp.sort === 'popular' ? 'popular' : 'newest';
  return (
    <>
      <Crumbs trail={[['Shop All', '/shop']]} />
      <PageHead eyebrow="The full edit" title="Shop" mark="all." />
      <Catalogue key={`${q}-${sort}`} initial={{ q, sort }} />
      <Recent />
    </>
  );
}
