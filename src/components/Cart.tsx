'use client';
import Link from 'next/link';
import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMinus, faPlus } from '@fortawesome/free-solid-svg-icons';
import { BULK_OFFER, PROMOS } from '@/data/config';
import { getProduct } from '@/data/products';
import { SIZE_CHART } from '@/data/sizes';
import { MAX_QTY, lineKey, totals } from '@/lib/pricing';
import { HoldButton } from './Fx';
import { Img } from './Img';
import { useStore } from './Store';

export function Summary({ t }: { t: ReturnType<typeof totals> }) {
  const { format } = useStore();
  return (
    <dl className="summary">
      <div><dt>Subtotal</dt><dd>{format(t.subtotal)}</dd></div>
      {t.discount > 0 && <div><dt>Discount{t.offer && ` (${t.offer})`}</dt><dd>−{format(t.discount)}</dd></div>}
      <div className="summary__total"><dt>Total</dt><dd data-testid="total">{format(t.total)}</dd></div>
    </dl>
  );
}

export function CartContents({ compact }: { compact?: boolean }) {
  const { cart, promo, setPromo, update, remove, clear, format, setPanel } = useStore();
  const [code, setCode] = useState('');
  const [msg, setMsg] = useState('');
  const t = totals(cart, promo);
  const close = () => setPanel(null);

  if (!cart.length) return (
    <div className="empty">
      <p>Your bag is empty. Start with the pieces people reach for most.</p>
      <Link href="/shop" className="btn btn--ink" onClick={close}>Continue Shopping</Link>
    </div>
  );
  return (
    <div className={compact ? 'cart cart--compact' : 'cart'}>
      <div>
        <div className="progress">
          <p>{t.subtotal >= BULK_OFFER.threshold ? '40% off is applied to your bag.' : `Add ${format(BULK_OFFER.threshold - t.subtotal)} more to get 40% off.`}</p>
          <progress max={BULK_OFFER.threshold} value={Math.min(t.subtotal, BULK_OFFER.threshold)} aria-label="Progress to the 40% offer" />
        </div>
        <ul className="lines">
          {cart.map((l) => {
            const p = getProduct(l.id)!; const v = p.variants.find((x) => x.id === l.variant)!; const k = lineKey(l);
            return (
              <li key={k} className="line">
                <Link href={`/product/${p.id}`} onClick={close}><Img name={v.image} alt={p.name} sizes="110px" /></Link>
                <div className="line__body">
                  <div className="line__head"><Link href={`/product/${p.id}`} onClick={close} className="card__name">{p.name}</Link><span>{format(p.price * l.qty)}</span></div>
                  <p className="muted small">{format(p.price)} each</p>
                  <div className="row wrap">
                    <label className="mini">Colour<select value={l.variant} onChange={(e) => update(k, { variant: e.target.value })}>{p.variants.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}</select></label>
                    <label className="mini">EU size<select value={l.size} onChange={(e) => update(k, { size: Number(e.target.value) })}>{SIZE_CHART[p.gender].filter((r) => p.stock[r.eu]).map((r) => <option key={r.eu} value={r.eu}>{r.eu}</option>)}</select></label>
                  </div>
                  <div className="line__foot">
                    <div className="stepper">
                      <button type="button" aria-label={`Decrease ${p.name} quantity`} disabled={l.qty <= 1} onClick={() => update(k, { qty: l.qty - 1 })}><FontAwesomeIcon icon={faMinus} /></button>
                      <output>{l.qty}</output>
                      <button type="button" aria-label={`Increase ${p.name} quantity`} disabled={l.qty >= Math.min(MAX_QTY, p.stock[l.size])} onClick={() => update(k, { qty: l.qty + 1 })}><FontAwesomeIcon icon={faPlus} /></button>
                    </div>
                    <button type="button" className="textbtn" onClick={() => remove(k)}>Remove</button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        <HoldButton className="cart__clear" run={clear}>Hold to clear bag</HoldButton>
      </div>
      <aside className="cart__side">
        <form className="promo" onSubmit={(e) => { e.preventDefault(); const c = code.trim().toUpperCase(); if (Object.hasOwn(PROMOS, c)) { setPromo(c); setMsg(t.subtotal >= BULK_OFFER.threshold ? `${c} saved. Your 40% offer is higher, so it stays applied.` : `${c} applied.`); } else setMsg('That code is not valid.'); }}>
          <label htmlFor={compact ? 'promo-d' : 'promo'}>Promo code</label>
          <div className="row"><input id={compact ? 'promo-d' : 'promo'} value={code} maxLength={20} onChange={(e) => setCode(e.target.value)} /><button className="btn btn--line btn--small">Apply</button></div>
          <p role="status" className="small">{msg}</p>
          {promo && <button type="button" className="textbtn" onClick={() => { setPromo(''); setMsg('Code removed.'); }}>Remove {promo}</button>}
        </form>
        <Summary t={t} />
        <Link href="/checkout" className="btn btn--citron" onClick={close}>Proceed to Checkout</Link>
        {compact && <Link href="/cart" className="btn btn--line" onClick={close}>View Bag</Link>}
        <Link href="/shop" className="textlink" onClick={close}>Continue Shopping</Link>
      </aside>
    </div>
  );
}
