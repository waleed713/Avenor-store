'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBagShopping, faBars, faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { faHeart, faUser } from '@fortawesome/free-regular-svg-icons';
import { CURRENCIES, type Currency } from '@/data/config';
import { NAV } from './nav';
import { Dropdown, Glide } from './Fx';
import { useStore } from './Store';

export function Wordmark() {
  return <Link href="/" className="wordmark" aria-label="AVENOR home"><b>AVENOR</b><small>SMART COMFORT.</small></Link>;
}

export function Header() {
  const { count, wishlist, setPanel, currency, setCurrency } = useStore();
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => { const f = () => setScrolled(window.scrollY > 40); f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f); }, []);
  return (
    <>
      <div className="announce">
        <p><span>Free standard international shipping over $250.00</span><b>40% off when you shop $1,000 or more</b></p>
        <Dropdown label="Currency" value={currency} options={(Object.keys(CURRENCIES) as Currency[]).map((c) => [c, c])} onChange={setCurrency} />
      </div>
      <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
        <button type="button" className="iconbtn header__burger" aria-label="Open menu" onClick={() => setPanel('menu')}><FontAwesomeIcon icon={faBars} /></button>
        <Wordmark />
        <nav className="header__nav" aria-label="Main"><Glide active={`a[href="${path}"]`} />{NAV.map((n) => <Link key={n.href} href={n.href} aria-current={path === n.href ? 'page' : undefined}>{n.label}</Link>)}</nav>
        <div className="header__icons">
          <button type="button" className="searchbtn" aria-label="Search" onClick={() => setPanel('search')}><FontAwesomeIcon icon={faMagnifyingGlass} /><span aria-hidden="true">Search</span></button>
          <Link className="iconbtn hide-s" href="/account" aria-label="Account"><FontAwesomeIcon icon={faUser} /></Link>
          <Link className="iconbtn hide-s" href="/wishlist" aria-label={`Wishlist, ${wishlist.length} items`}><FontAwesomeIcon icon={faHeart} />{wishlist.length > 0 && <i className="badge">{wishlist.length}</i>}</Link>
          <button type="button" className="iconbtn" aria-label={`Shopping bag, ${count} items`} onClick={() => setPanel('cart')}><FontAwesomeIcon icon={faBagShopping} />{count > 0 && <i key={count} className="badge">{count}</i>}</button>
        </div>
      </header>
    </>
  );
}
