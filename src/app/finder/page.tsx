import { Finder } from '@/components/Finder';
import { Crumbs, PageHead } from '@/components/Page';
import { meta } from '@/lib/meta';
export const metadata = { ...meta('Find Your Fit', 'Answer five questions and see the AVENOR pairs that match.', '/finder') };
export default function Page() {
  return <><Crumbs trail={[['Find Your Fit', '/finder']]} /><PageHead eyebrow="AVENOR Smart Fit" title="Find your" mark="perfect fit." /><section className="panel smartfit" aria-label="Fit finder"><Finder /></section></>;
}
