import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faApplePay, faCcAmex, faCcMastercard, faCcPaypal, faCcVisa, faGooglePay, faInstagram, faPinterestP, faTiktok } from '@fortawesome/free-brands-svg-icons';
import { CATEGORIES } from '@/data/products';
import { STORE } from '@/data/config';
import { Wordmark } from './Header';

const pay = [[faCcVisa, 'Visa'], [faCcMastercard, 'Mastercard'], [faCcAmex, 'American Express'], [faCcPaypal, 'PayPal'], [faApplePay, 'Apple Pay'], [faGooglePay, 'Google Pay']] as const;

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__grid">
        <div><Wordmark /><p>Modern footwear designed around everyday movement.</p>
          <p className="footer__social">{[[faInstagram, 'Instagram'], [faTiktok, 'TikTok'], [faPinterestP, 'Pinterest']].map(([icon, label]) => <Link key={label as string} href="/contact#social" aria-label={`${label}: channel coming soon`}><FontAwesomeIcon icon={icon as typeof faInstagram} /></Link>)}</p>
        </div>
        <nav aria-label="Shop"><h2>Shop</h2><Link href="/shop">Shop All</Link>{CATEGORIES.map((c) => <Link key={c.slug} href={`/category/${c.slug}`}>{c.name}</Link>)}</nav>
        <nav aria-label="Support"><h2>Support</h2><Link href="/finder">Find Your Fit</Link><Link href="/shipping-returns">Shipping and Returns</Link><Link href="/contact">Contact</Link></nav>
        <address><h2>Studio</h2>{STORE.studio.map((l) => <span key={l}>{l}</span>)}<span>{STORE.phone}</span></address>
      </div>
      <p className="footer__statement" aria-hidden="true">SMART COMFORT.</p>
      <div className="footer__base">
        <p>© 2026 AVENOR. All rights reserved.</p>
        <nav className="footer__legal" aria-label="Legal"><Link href="/privacy">Privacy Policy</Link><Link href="/terms">Terms and Conditions</Link><Link href="/shipping-returns">Shipping and Returns</Link></nav>
        <ul aria-label="Payment methods">{pay.map(([i, l]) => <li key={l}><FontAwesomeIcon icon={i} title={l} /></li>)}</ul>
      </div>
    </footer>
  );
}
