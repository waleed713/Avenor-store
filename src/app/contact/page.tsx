import { STORE } from '@/data/config';
import { Crumbs, PageHead } from '@/components/Page';
import { meta } from '@/lib/meta';
export const metadata = meta('Contact', 'Contact AVENOR Studio.', '/contact');
export default function Page() {
  return (
    <>
      <Crumbs trail={[['Contact', '/contact']]} />
      <PageHead eyebrow="Say hello" title="Contact" mark="us." />
      <div className="wrap section prose"><address>{STORE.studio.map((l) => <span key={l}>{l}<br /></span>)}{STORE.phone}</address><h2 id="social">Social channels</h2><p>Our social channels are opening soon.</p></div>
    </>
  );
}
