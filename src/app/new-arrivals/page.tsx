import { Catalogue } from '@/components/Catalogue';
import { Crumbs, PageHead } from '@/components/Page';
import { NEW_SINCE } from '@/data/config';
import { meta } from '@/lib/meta';
export const metadata = meta('New Arrivals', 'The latest AVENOR footwear for men and women, newest first.', '/new-arrivals', '/img/arrivals-1344.webp');
export default function Page() {
  return <><Crumbs trail={[['New Arrivals', '/new-arrivals']]} /><PageHead eyebrow="Just landed" title="New" mark="arrivals." image="arrivals" alt="Heels, sneakers, loafers and sandals arranged on travertine blocks" /><Catalogue locked={{ since: NEW_SINCE }} /></>;
}
