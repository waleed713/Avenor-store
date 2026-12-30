import { Catalogue } from '@/components/Catalogue';
import { Crumbs, PageHead } from '@/components/Page';
import { meta } from '@/lib/meta';

export const metadata = meta("Men's Footwear", "Men's sneakers, loafers, Oxfords, Chelsea boots and slides with clear EU, UK and US sizing.", '/men', '/img/men-1344.webp');

export default function Page() {
  return (
    <>
      <Crumbs trail={[['Men', '/men']]} />
      <PageHead eyebrow="Men's collection" title="Made for" mark="him." image="men" alt="A man in charcoal and off-white sneakers against concrete architecture" />
      <Catalogue locked={{ gender: 'men' }} />
    </>
  );
}
