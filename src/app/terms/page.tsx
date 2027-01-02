import { LegalPage, type Section } from '@/components/Legal';
import { meta } from '@/lib/meta';
export const metadata = meta('Terms and Conditions', 'The terms for using the AVENOR store, its prices and offers.', '/terms');

const SECTIONS: Section[] = [
  { id: 'use', title: 'Using this site', body: ['By using this site you agree to these terms. Please use it lawfully and do not attempt to disrupt it.'] },
  { id: 'orders', title: 'Orders and payment', body: ['Online payment is not yet available. Completing checkout does not create a contract of sale, take payment or dispatch goods.'] },
  { id: 'prices', title: 'Prices', body: ['Prices are set in US dollars. Other currencies are indicative conversions and are not live exchange rates.', 'No shipping charge is added in the bag or at checkout. Import duties or taxes charged by your country are not included.'] },
  { id: 'offers', title: 'Offers and promo codes', body: ['Code WALEED takes 20% off the items in your bag.', 'Bags with a subtotal of US$1,000 or more receive 40% off automatically.', 'The two offers are not combined: the larger discount applies. Offers may be changed or withdrawn.'] },
  { id: 'products', title: 'Products and sizing', body: ['Colours can look different from screen to screen. Size conversions and foot lengths are guidance.', 'Availability may change while an item is in your bag.'] },
  { id: 'returns', title: 'Delivery and returns', body: ['Delivery times are estimates. Unworn pairs in original packaging may be returned within 30 days of delivery.'] },
  { id: 'content', title: 'Content', body: ['The AVENOR name, text and site design may not be copied without permission.'] },
  { id: 'changes', title: 'Changes to these terms', body: ['The version shown here applies at the time you use the site.'] },
];

export default function Page() {
  return <LegalPage name="Terms and Conditions" path="/terms" title="Terms and" mark="conditions." intro="Prices, offers, orders and returns, in plain words." sections={SECTIONS} />;
}
