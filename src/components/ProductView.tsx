'use client';
import { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMinus, faPlus, faRotateLeft, faTruck } from '@fortawesome/free-solid-svg-icons';
import { getProduct, inStock } from '@/data/products';
import { DELIVERY_METHODS } from '@/data/config';
import { FIT_NOTES } from '@/data/sizes';
import { MAX_QTY } from '@/lib/pricing';
import { ProgressButton } from './Fx';
import { Img } from './Img';
import { GuideLink, SizePicker, Swatches, WishButton } from './ProductBits';
import { parseSizes, usePersisted, useStore } from './Store';

export function ProductView({ id }: { id: string }) {
  const product = getProduct(id)!;
  const { add, viewed, format } = useStore();
  const [variantId, setVariant] = useState(product.variants[0].id);
  const [chosen, setSize] = useState(0);
  const preferred = usePersisted('avenor.sizes', parseSizes)[product.gender];
  const size = chosen || (product.stock[preferred] ? preferred : 0);
  const [qty, setQty] = useState(1);
  const [shot, setShot] = useState(0);
  const [error, setError] = useState('');
  useEffect(() => { viewed(id); }, [id, viewed]);
  const v = product.variants.find((x) => x.id === variantId)!;
  const shots = [{ name: v.image, label: 'Product', cls: '' }, v.worn ? { name: v.worn, label: 'On foot', cls: 'cover' } : { name: v.image, label: 'Detail', cls: 'zoom' }];
  const available = inStock(product);
  const max = Math.min(MAX_QTY, size ? product.stock[size] : MAX_QTY);
  const check = () => {
    if (!size) { setError('Please select a size first.'); document.getElementById('size-block')?.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
    return !!size;
  };
  const buy = () => add({ id, variant: variantId, size, qty: Math.min(qty, max) });
  return (
    <div className="wrap pdp">
      <div className="pdp__gallery">
        <div className="pdp__main"><Img key={shot} name={shots[shot].name} alt={`${product.name}, ${shots[shot].label.toLowerCase()} view`} sizes="(min-width: 900px) 55vw, 92vw" className={shots[shot].cls} eager /></div>
        <div className="thumbs">{shots.map((s, i) => <button key={s.label} type="button" aria-pressed={shot === i} aria-label={`${s.label} photo`} onClick={() => setShot(i)}><Img name={s.name} alt="" sizes="90px" className={s.cls} /><span>{s.label}</span></button>)}</div>
      </div>
      <div className="pdp__info">
        <p className="eyebrow">{product.gender === 'men' ? 'Men' : 'Women'} · {product.type}</p>
        <h1 className="display display--l">{product.name}</h1>
        <p className="price">{format(product.price)}</p>
        <p>{product.summary}</p>
        <Swatches product={product} value={variantId} onChange={setVariant} />
        <div id="size-block">
          <SizePicker product={product} value={size} onChange={(n) => { setSize(n); setQty((q) => Math.min(q, product.stock[n])); setError(''); }} />
          <GuideLink gender={product.gender} size={size} />
          <p className="error" role="alert">{error}</p>
        </div>
        <p className="small muted"><b>Fit:</b> {FIT_NOTES[product.categories[0]]}</p>
        <div className="row">
          <div className="stepper"><button type="button" aria-label="Decrease quantity" disabled={qty <= 1} onClick={() => setQty(qty - 1)}><FontAwesomeIcon icon={faMinus} /></button><output aria-label="Quantity">{qty}</output><button type="button" aria-label="Increase quantity" disabled={qty >= max} onClick={() => setQty(qty + 1)}><FontAwesomeIcon icon={faPlus} /></button></div>
          <ProgressButton className="btn btn--ink grow" disabled={!available} check={check} run={buy}>{available ? 'Add to Bag' : 'Sold out'}</ProgressButton>
          <WishButton product={product} />
        </div>
        <div className="accordion">
          <details open><summary>Product details</summary><p>{product.description}</p><ul>{product.details.map((d) => <li key={d}>{d}</li>)}</ul></details>
          <details><summary><FontAwesomeIcon icon={faTruck} /> Delivery</summary><ul>{DELIVERY_METHODS.map((m) => <li key={m.id}>{m.label}: {m.eta}</li>)}</ul></details>
          <details><summary><FontAwesomeIcon icon={faRotateLeft} /> Returns</summary><p>Unworn pairs in original packaging may be returned within 30 days of delivery.</p></details>
        </div>
      </div>
      <div className="buybar">
        <div><b>{product.name}</b><span>{format(product.price)}{size ? ` · EU ${size}` : ''}</span></div>
        <ProgressButton className="btn btn--citron" disabled={!available} check={check} run={buy}>{!available ? 'Sold out' : size ? 'Add to Bag' : 'Select size'}</ProgressButton>
      </div>
    </div>
  );
}
