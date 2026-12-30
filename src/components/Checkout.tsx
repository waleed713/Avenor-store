'use client';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck, faLock } from '@fortawesome/free-solid-svg-icons';
import { COUNTRY_CODES, DELIVERY_METHODS, PAYMENT_METHODS, type DeliveryId } from '@/data/config';
import { getProduct } from '@/data/products';
import { totals, type CartLine } from '@/lib/pricing';
import { fieldError, type Address } from '@/lib/validate';
import { Summary } from './Cart';
import { Img } from './Img';
import { useStore } from './Store';

const STEPS = ['Contact', 'Address', 'Delivery', 'Payment', 'Review'];
const names = typeof Intl !== 'undefined' ? new Intl.DisplayNames(['en'], { type: 'region' }) : null;
const COUNTRIES = COUNTRY_CODES.map((c) => [c, names?.of(c) ?? c]).sort((a, b) => a[1].localeCompare(b[1]));
type Field = keyof Address;
const FIELDS: Record<Field, [string, string, string]> = {
  fullName: ['Full name', 'text', 'name'], email: ['Email', 'email', 'email'], phone: ['Phone', 'tel', 'tel'], country: ['Country', 'text', 'country'],
  street: ['Street address', 'text', 'street-address'], city: ['City', 'text', 'address-level2'], state: ['State / Province (optional)', 'text', 'address-level1'], postal: ['Postal code (if used)', 'text', 'postal-code'],
};
const GROUPS: Field[][] = [['fullName', 'email', 'phone'], ['country', 'street', 'city', 'state', 'postal']];
export interface Order { orderId: string; lines: CartLine[]; address: Address; delivery: DeliveryId; payment: string; totals: ReturnType<typeof totals> }

export function OrderLines({ lines }: { lines: CartLine[] }) {
  const { format } = useStore();
  return (
    <ul className="orderlines">
      {lines.map((l) => { const p = getProduct(l.id)!; const v = p.variants.find((x) => x.id === l.variant)!; return (
        <li key={`${l.id}${l.variant}${l.size}`}><Img name={v.image} alt="" sizes="64px" /><span><b>{p.name}</b><small>{v.name} · EU {l.size} · Qty {l.qty}</small></span><span>{format(p.price * l.qty)}</span></li>
      ); })}
    </ul>
  );
}

export function Checkout() {
  const { cart, promo, format, clear, addOrder } = useStore();
  const [step, setStep] = useState(0);
  const [a, setA] = useState<Address>({ fullName: '', email: '', phone: '', country: '', street: '', city: '', state: '', postal: '' });
  const [errors, setErrors] = useState<Partial<Address>>({});
  const [delivery, setDelivery] = useState<DeliveryId>('standard');
  const [payment, setPayment] = useState('');
  const [problem, setProblem] = useState('');
  const [busy, setBusy] = useState(false);
  const [order, setOrder] = useState<Order | null>(null);
  const top = useRef<HTMLDivElement>(null);
  const t = totals(cart, promo, delivery);
  const go = (n: number) => { setStep(n); setProblem(''); top.current?.scrollIntoView({ block: 'start' }); };

  const next = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (step < 2) {
      const found: Partial<Address> = {};
      for (const f of GROUPS[step]) { const m = fieldError(f, a[f]); if (m) found[f] = m; }
      setErrors(found);
      const first = GROUPS[step].find((f) => found[f]);
      if (first) { (e.currentTarget.elements.namedItem(first) as HTMLElement).focus(); return; }
    }
    if (step === 3 && !payment) return setProblem('Choose a payment method to continue.');
    go(step + 1);
  };
  const place = async () => {
    setBusy(true); setProblem('');
    try {
      const res = await fetch('/api/checkout', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ lines: cart, address: a, delivery, payment, promo }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setOrder(data); clear(); window.scrollTo(0, 0);
      addOrder({ orderId: data.orderId, lines: data.lines, total: data.totals.total, date: new Date().toISOString() });
    } catch (err) { setProblem(err instanceof Error && err.message ? err.message : 'We could not reach the store. Please try again.'); }
    finally { setBusy(false); }
  };

  if (order) {
    const m = DELIVERY_METHODS.find((x) => x.id === order.delivery)!;
    return (
      <div className="wrap confirm">
        <span className="confirm__mark"><FontAwesomeIcon icon={faCheck} /></span>
        <p className="eyebrow">Checkout complete · No payment has been taken</p>
        <h1 className="display display--l">Thank you, {order.address.fullName.split(' ')[0]}.</h1>
        <p>Order reference <b data-testid="order-id">{order.orderId}</b></p>
        <div className="confirm__grid">
          <section><h2>Items</h2><OrderLines lines={order.lines} /><Summary t={order.totals} label="Shipping" /></section>
          <section><h2>Shipping to</h2><address>{order.address.fullName}<br />{order.address.street}<br />{[order.address.city, order.address.state, order.address.postal].filter(Boolean).join(', ')}<br />{names?.of(order.address.country)}<br />{order.address.email}<br />{order.address.phone}</address><h2>Delivery</h2><p>{m.label}, {m.eta}</p><h2>Payment</h2><p>{order.payment}. Not charged.</p></section>
        </div>
        <Link href="/shop" className="btn btn--ink">Continue Shopping</Link>
      </div>
    );
  }
  if (!cart.length) return <div className="wrap empty"><h1 className="display display--m">Checkout</h1><p>Your bag is empty.</p><Link href="/shop" className="btn btn--ink">Continue Shopping</Link></div>;

  return (
    <div className="wrap checkout" ref={top}>
      <div>
        <h1 className="display display--m">Checkout</h1>
        <p className="notice"><FontAwesomeIcon icon={faLock} /> Online payment is not yet available. No card details are requested and you will not be charged.</p>
        <ol className="steps">{STEPS.map((s, i) => <li key={s} aria-current={i === step ? 'step' : undefined} className={i < step ? 'done' : ''}><button type="button" disabled={i > step} onClick={() => go(i)}><span>{i + 1}</span>{s}</button></li>)}</ol>
        {step < 4 ? (
          <form onSubmit={next} noValidate className="form" key={step}>
            {step < 2 && GROUPS[step].map((f) => { const [label, type, auto] = FIELDS[f]; const props = { id: f, name: f, autoComplete: auto, value: a[f], 'aria-invalid': !!errors[f], 'aria-describedby': `${f}-e`, onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => { setA({ ...a, [f]: e.target.value }); setErrors({ ...errors, [f]: '' }); } }; return (
              <div key={f} className="field">
                <label htmlFor={f}>{label}</label>
                {f === 'country' ? <select {...props}><option value="">Select country</option>{COUNTRIES.map(([c, n]) => <option key={c} value={c}>{n}</option>)}</select> : <input {...props} type={type} maxLength={120} />}
                <p className="error" id={`${f}-e`}>{errors[f]}</p>
              </div>
            ); })}
            {step === 2 && <fieldset><legend>Delivery method</legend>{DELIVERY_METHODS.map((m) => <label key={m.id} className="option"><input type="radio" name="delivery" checked={delivery === m.id} onChange={() => setDelivery(m.id)} /><span><b>{m.label}</b><small>{m.eta}</small></span><span>{totals(cart, promo, m.id).shipping ? format(m.price) : 'Free'}</span></label>)}</fieldset>}
            {step === 3 && <fieldset><legend>Payment method</legend>{PAYMENT_METHODS.map((m) => <label key={m} className="option"><input type="radio" name="payment" checked={payment === m} onChange={() => { setPayment(m); setProblem(''); }} /><span><b>{m}</b><small>No charge at this step</small></span></label>)}</fieldset>}
            <p className="error" role="alert">{problem}</p>
            <div className="row">{step > 0 ? <button type="button" className="textbtn" onClick={() => go(step - 1)}>Back</button> : <Link href="/cart" className="textbtn">Back to bag</Link>}<button className="btn btn--ink grow">Continue</button></div>
          </form>
        ) : (
          <div className="review">
            <dl>
              {([['Contact', `${a.fullName}, ${a.email}, ${a.phone}`, 0], ['Ship to', [a.street, a.city, a.state, a.postal, names?.of(a.country)].filter(Boolean).join(', '), 1], ['Delivery', DELIVERY_METHODS.find((m) => m.id === delivery)!.label, 2], ['Payment', payment, 3]] as const).map(([k, val, s]) => <div key={k}><dt>{k}</dt><dd>{val}</dd><button type="button" className="textbtn" onClick={() => go(s)}>Edit</button></div>)}
            </dl>
            <p className="error" role="alert">{problem}</p>
            <button type="button" className="btn btn--citron" disabled={busy} onClick={place}>{busy ? 'Checking your order…' : 'Complete Checkout'}</button>
          </div>
        )}
      </div>
      <aside className="checkout__side"><h2>Order summary</h2><OrderLines lines={cart} /><Summary t={t} label="Shipping" /></aside>
    </div>
  );
}
