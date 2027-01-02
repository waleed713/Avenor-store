'use client';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBagShopping, faBoxOpen, faHeadset, faHeart, faRulerHorizontal, faTruck } from '@fortawesome/free-solid-svg-icons';
import { CURRENCIES, type Currency } from '@/data/config';
import { getProduct } from '@/data/products';
import { SIZE_CHART } from '@/data/sizes';
import { OrderLines } from './Checkout';
import { HoldButton } from './Fx';
import { Arrow } from './Sections';
import { Rail, Recent } from './Shelves';
import { parseOrders, parseSizes, save, usePersisted, useStore } from './Store';

export function Account() {
  const { format, wishlist, count, currency, setCurrency, setGuide, notify } = useStore();
  const orders = usePersisted('avenor.orders', parseOrders);
  const sizes = usePersisted('avenor.sizes', parseSizes);
  const tiles = [
    { href: '/cart', icon: faBagShopping, label: 'In your bag', value: count },
    { href: '/wishlist', icon: faHeart, label: 'Saved pairs', value: wishlist.length },
    { href: '#orders', icon: faBoxOpen, label: 'Orders', value: orders.length },
  ];
  return (
    <>
      <div className="wrap tilesrow">
        {tiles.map((t) => <Link key={t.label} href={t.href} className="stat"><FontAwesomeIcon icon={t.icon} /><b>{t.value}</b><span>{t.label}</span></Link>)}
      </div>
      <div className="wrap section account">
        <section className="box" id="orders" aria-labelledby="orders-h">
          <h2 id="orders-h">Your orders</h2>
          {orders.length ? orders.map((o, i) => (
            <details key={o.orderId} className="order" open={i === 0}>
              <summary><span><b>{o.orderId}</b><small>{new Date(o.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })} · Not charged</small></span><b>{format(o.total)}</b></summary>
              <OrderLines lines={o.lines} />
            </details>
          )) : <div className="box__empty"><p>You have no orders yet.</p><Link href="/shop" className="btn btn--ink">Start Shopping <Arrow /></Link></div>}
          {orders.length > 0 && <HoldButton run={() => { save('avenor.orders', []); notify('Order history cleared'); }}>Hold to clear history</HoldButton>}
        </section>
        <div className="account__side">
          <section className="box" aria-labelledby="pref-h">
            <h2 id="pref-h">Your preferences</h2>
            <p className="muted">Your size is preselected while you shop.</p>
            {(['women', 'men'] as const).map((g) => (
              <label key={g} className="field">{g === 'women' ? "Women's size (EU)" : "Men's size (EU)"}
                <select value={sizes[g]} onChange={(e) => { save('avenor.sizes', { ...sizes, [g]: Number(e.target.value) }); notify('Preference saved'); }}><option value={0}>Not set</option>{SIZE_CHART[g].map((r) => <option key={r.eu} value={r.eu}>{r.eu}</option>)}</select>
              </label>
            ))}
            <label className="field">Currency<select value={currency} onChange={(e) => setCurrency(e.target.value as Currency)}>{Object.keys(CURRENCIES).map((c) => <option key={c}>{c}</option>)}</select></label>
          </section>
          <section className="box box--ink" aria-labelledby="care-h">
            <h2 id="care-h">Client care</h2>
            <button type="button" onClick={() => setGuide('women')}><FontAwesomeIcon icon={faRulerHorizontal} /> Size guide <Arrow /></button>
            <Link href="/shipping-returns"><FontAwesomeIcon icon={faTruck} /> Shipping and returns <Arrow /></Link>
            <Link href="/contact"><FontAwesomeIcon icon={faHeadset} /> Contact us <Arrow /></Link>
          </section>
          <p className="muted small">Your preferences and history are saved on this device.</p>
        </div>
      </div>
      <Rail title="Saved for later" products={wishlist.map((id) => getProduct(id)!)} />
      <Recent />
    </>
  );
}
