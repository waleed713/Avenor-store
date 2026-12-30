import { Crumbs, PageHead } from '@/components/Page';
import { meta } from '@/lib/meta';
export const metadata = meta('Terms and Conditions', 'Terms and Conditions for AVENOR.', '/terms');
export default function Page() {
  return <><Crumbs trail={[['Terms and Conditions', '/terms']]} /><PageHead eyebrow="Legal" title="Terms and" mark="conditions." /><div className="wrap section prose"><h2>Orders and payment</h2><p>Online payment is not yet available. Completing checkout does not create a contract of sale, take payment or dispatch goods.</p><h2>Prices</h2><p>Prices are set in US dollars. Other currencies are indicative conversions and are not live exchange rates.</p><h2>Product information</h2><p>Sizing conversions, availability and delivery estimates are indicative and may change.</p></div></>;
}
