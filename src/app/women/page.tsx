import { Catalogue } from '@/components/Catalogue';
import { Crumbs, PageHead } from '@/components/Page';
import { meta } from '@/lib/meta';

export const metadata = meta("Women's Footwear", "Women's pointed heels and flat sandals with clear EU, UK and US sizing.", '/women', '/img/women-1344.webp');

export default function Page() {
  return (
    <>
      <Crumbs trail={[['Women', '/women']]} />
      <PageHead eyebrow="Women's collection" title="Made for" mark="her." image="women" alt="A woman in an ivory coat crossing a sunlit gallery" />
      <Catalogue locked={{ gender: 'women' }} />
    </>
  );
}
