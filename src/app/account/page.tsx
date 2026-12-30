import { Account } from '@/components/Account';
import { Crumbs, PageHead } from '@/components/Page';
import { meta } from '@/lib/meta';
export const metadata = { ...meta('Account', 'Your AVENOR account: orders, saved pairs and preferences.', '/account'), robots: { index: false } };
export default function Page() {
  return <><Crumbs trail={[['Account', '/account']]} /><PageHead eyebrow="Account" title="Welcome" mark="back." text="Your orders, saved pairs and sizes in one place." /><Account /></>;
}
