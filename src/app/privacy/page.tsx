import { Crumbs, PageHead } from '@/components/Page';
import { meta } from '@/lib/meta';
export const metadata = meta('Privacy Policy', 'Privacy Policy for AVENOR.', '/privacy');
export default function Page() {
  return <><Crumbs trail={[['Privacy Policy', '/privacy']]} /><PageHead eyebrow="Legal" title="Privacy" mark="policy." /><div className="wrap section prose"><h2>What stays on your device</h2><p>Your bag, wishlist, recently viewed pairs, recent searches, currency and promo code are kept in your browser storage. You can remove them by clearing site data.</p><h2>Checkout</h2><p>Details typed at checkout are sent to this site server only to check your order. They are not saved to a database, and no payment details are requested.</p><h2>Tracking</h2><p>This site includes no analytics or advertising scripts.</p></div></>;
}
