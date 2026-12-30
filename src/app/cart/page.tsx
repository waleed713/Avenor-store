import { CartContents } from '@/components/Cart';
import { Crumbs, PageHead } from '@/components/Page';
import { meta } from '@/lib/meta';
export const metadata = { ...meta('Shopping Bag', 'Review the pairs in your AVENOR shopping bag.', '/cart'), robots: { index: false } };
export default function Page() {
  return <><Crumbs trail={[['Shopping Bag', '/cart']]} /><PageHead eyebrow="Shopping bag" title="Your" mark="bag." /><div className="wrap section"><CartContents /></div></>;
}
