import { Wishlist } from '@/components/Wishlist';
import { Crumbs, PageHead } from '@/components/Page';
import { meta } from '@/lib/meta';
export const metadata = { ...meta('Wishlist', 'Your saved AVENOR footwear.', '/wishlist'), robots: { index: false } };
export default function Page() {
  return <><Crumbs trail={[['Wishlist', '/wishlist']]} /><PageHead eyebrow="Wishlist" title="Saved" mark="pairs." /><Wishlist /></>;
}
