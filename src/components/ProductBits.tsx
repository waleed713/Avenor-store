'use client';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart as solidHeart, faRulerHorizontal } from '@fortawesome/free-solid-svg-icons';
import { faHeart } from '@fortawesome/free-regular-svg-icons';
import { SIZE_CHART, type Gender } from '@/data/sizes';
import type { Product } from '@/data/products';
import { useStore } from './Store';

export function Swatches({ product, value, onChange }: { product: Product; value: string; onChange: (v: string) => void }) {
  return (
    <div className="swatches" role="group" aria-label="Colour">
      {product.variants.map((v) => (
        <button key={v.id} type="button" className={`swatch swatch--${v.swatch}`} aria-pressed={v.id === value} aria-label={v.name} title={v.name} onClick={() => onChange(v.id)} />
      ))}
      <span className="swatches__name">{product.variants.find((v) => v.id === value)?.name}</span>
    </div>
  );
}

export function SizePicker({ product, value, onChange }: { product: Product; value: number; onChange: (n: number) => void }) {
  return (
    <div className="sizes" role="group" aria-label="EU size">
      {SIZE_CHART[product.gender].map((r) => (
        <button key={r.eu} type="button" className="size" disabled={!product.stock[r.eu]} aria-pressed={value === r.eu}
          aria-label={`EU ${r.eu}${product.stock[r.eu] ? '' : ', sold out'}`} onClick={() => onChange(r.eu)}>{r.eu}</button>
      ))}
    </div>
  );
}

export function WishButton({ product, className = '' }: { product: Product; className?: string }) {
  const { wishlist, toggleWish } = useStore();
  const on = wishlist.includes(product.id);
  return (
    <button type="button" className={`iconbtn wish ${on ? 'wish--on' : ''} ${className}`} aria-pressed={on} aria-label={`${on ? 'Remove' : 'Save'} ${product.name} ${on ? 'from' : 'to'} wishlist`} onClick={() => toggleWish(product.id)}>
      <FontAwesomeIcon icon={on ? solidHeart : faHeart} />
    </button>
  );
}

export function GuideLink({ gender, size }: { gender: Gender; size: number }) {
  const { setGuide } = useStore();
  const rows = SIZE_CHART[gender];
  const row = rows.find((r) => r.eu === size);
  return (
    <div className="guidelink">
      <p className="guidelink__info">{row ? `EU ${row.eu} · UK ${row.uk} · US ${row.us} · ${row.cm} cm` : `${gender === 'men' ? "Men's" : "Women's"} sizing, EU ${rows[0].eu} to ${rows.at(-1)!.eu}`}</p>
      <span className="guidelink__wrap">
        <button type="button" className="textbtn" onClick={() => setGuide(gender)}><FontAwesomeIcon icon={faRulerHorizontal} /> Size guide</button>
        <span className="guidelink__peek" aria-hidden="true">
          <b>EU / cm</b>{rows.filter((_, i) => i % 2 === 0).map((r) => <span key={r.eu}>{r.eu} <i>{r.cm}</i></span>)}
        </span>
      </span>
    </div>
  );
}
