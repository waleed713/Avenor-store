import Link from 'next/link';
export default function NotFound() { return <div className="wrap empty"><h1 className="display display--l">Off the path.</h1><p>That page does not exist.</p><Link href="/shop" className="btn btn--ink">Explore the Collection</Link></div>; }
