'use client';
import Link from 'next/link';
import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRightArrowLeft, faBagShopping, faPlus } from '@fortawesome/free-solid-svg-icons';
import { inStock, type Product } from '@/data/products';
import { ProgressButton } from './Fx';
import { Img } from './Img';
import { GuideLink, SizePicker, Swatches, WishButton } from './ProductBits';
import { parseSizes, usePersisted, useStore } from './Store';

const SIZES = '(min-width: 1100px) 30vw, (min-width: 640px) 46vw, 92vw';

export function ProductCard({ product, note }: { product: Product; note?: string }) {
  const { add, setQuick, format } = useStore();
  const [variantId, setVariant] = useState(product.variants[0].id);
  const [chosen, setSize] = useState(0);
  const preferred = usePersisted('avenor.sizes', parseSizes)[product.gender];
  const size = chosen || (product.stock[preferred] ? preferred : 0);
  const [alt, setAlt] = useState(false);
  const [error, setError] = useState(false);
  const v = product.variants.find((x) => x.id === variantId)!;
  const available = inStock(product);


  return (
    <article className={`card ${alt ? 'card--alt' : ''}`}>
      <div className="card__stage">
        <Link href={`/product/${product.id}`} className="card__media" aria-label={`${product.name}, view details`}
          onClick={(e) => { if (matchMedia('(hover: none)').matches) { e.preventDefault(); setAlt(!alt); } }}>
          <Img name={v.image} alt={`${product.name} ${product.type.toLowerCase()} in ${v.name.toLowerCase()}`} sizes={SIZES} className="card__img card__img--main" />
          {v.worn
            ? <Img name={v.worn} alt={`${product.name} worn by a model`} sizes={SIZES} className="card__img card__img--alt card__img--worn" />
            : <Img name={v.image} alt="" sizes={SIZES} className="card__img card__img--alt card__img--detail" />}
          <span className="card__view">{v.worn ? 'On foot' : 'Detail'}</span>
        </Link>
        {!available ? <span className="tag tag--out">Sold out</span> : note ? <span className="tag">{note}</span> : null}
        <WishButton product={product} className="card__wish" />
        <button type="button" className="iconbtn card__toggle" onClick={() => setAlt(!alt)} aria-pressed={alt} aria-label="Switch product photo"><FontAwesomeIcon icon={faArrowRightArrowLeft} /></button>
        <button type="button" className="iconbtn card__quick" onClick={() => setQuick(product.id)} aria-label={`Quick view ${product.name}`}><FontAwesomeIcon icon={faPlus} /></button>
        <div className="card__panel">
          <Swatches product={product} value={variantId} onChange={setVariant} />
          <SizePicker product={product} value={size} onChange={(n) => { setSize(n); setError(false); }} />
          <GuideLink gender={product.gender} size={size} />
          <div className="card__actions">
            <ProgressButton className="btn btn--citron btn--small" disabled={!available} check={() => { if (!size) setError(true); return !!size; }} run={() => add({ id: product.id, variant: variantId, size, qty: 1 })}>
              <FontAwesomeIcon icon={faBagShopping} /> {!available ? 'Sold out' : error ? 'Select a size' : 'Add to Bag'}
            </ProgressButton>
            <button type="button" className="textbtn" onClick={() => setQuick(product.id)}>Quick view</button>
          </div>
        </div>
      </div>
      <div className="card__info">
        <div>
          <h3 className="card__name"><Link href={`/product/${product.id}`}>{product.name}</Link></h3>
          <p className="muted">{product.type} · {v.name}</p>
        </div>
        <p className="card__price">{format(product.price)}</p>
      </div>
    </article>
  );
}
