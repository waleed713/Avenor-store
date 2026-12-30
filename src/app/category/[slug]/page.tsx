import { notFound } from 'next/navigation';
import { CATEGORIES } from '@/data/products';
import { Catalogue } from '@/components/Catalogue';
import { Crumbs, PageHead } from '@/components/Page';
import { meta } from '@/lib/meta';

type Props = { params: Promise<{ slug: string }> };
const find = async (p: Props['params']) => { const { slug } = await p; return CATEGORIES.find((c) => c.slug === slug); };
export const generateStaticParams = () => CATEGORIES.map((c) => ({ slug: c.slug }));
export async function generateMetadata({ params }: Props) {
  const c = await find(params);
  return c ? meta(c.name, `${c.line} Shop AVENOR ${c.name.toLowerCase()} with international sizing.`, `/category/${c.slug}`) : {};
}
export default async function Page({ params }: Props) {
  const c = await find(params);
  if (!c) notFound();
  return <><Crumbs trail={[['Collections', '/collections'], [c.name, `/category/${c.slug}`]]} /><PageHead eyebrow="Collection" title={c.name} text={c.line} /><Catalogue key={c.slug} locked={{ category: c.slug }} /></>;
}
