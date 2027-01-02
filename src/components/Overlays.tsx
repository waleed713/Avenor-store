'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { faHeart, faUser } from '@fortawesome/free-regular-svg-icons';
import { CATEGORIES, PRODUCTS, getProduct, type Product } from '@/data/products';
import { CURRENCIES, type Currency } from '@/data/config';
import { SIZE_CHART, type Gender } from '@/data/sizes';
import { search } from '@/lib/catalogue';
import { NAV } from './nav';
import { CartContents } from './Cart';
import { Dialog } from './Dialog';
import { Glide, ProgressButton } from './Fx';
import { Img } from './Img';
import { GuideLink, SizePicker, Swatches, WishButton } from './ProductBits';
import { parseSizes, save, strings, useStore, usePersisted } from './Store';

function QuickView({ product }: { product: Product }) {
  const { add, setQuick, format } = useStore();
  const [variantId, setVariant] = useState(product.variants[0].id);
  const [chosen, setSize] = useState(0);
  const preferred = usePersisted('avenor.sizes', parseSizes)[product.gender];
  const size = chosen || (product.stock[preferred] ? preferred : 0);
  const [shot, setShot] = useState(0);
  const [error, setError] = useState('');
  const v = product.variants.find((x) => x.id === variantId)!;
  const shots = [v.image, ...(v.worn ? [v.worn] : [])];
  return (
    <Dialog label={`Quick view: ${product.name}`} className="dialog--quick" onClose={() => setQuick(null)}>
      <div className="quick">
        <div className="quick__gallery">
          <Img key={shots[shot] ?? v.image} name={shots[shot] ?? v.image} alt={shot ? `${product.name} worn by a model` : product.name} sizes="(min-width: 800px) 45vw, 92vw" className={`quick__img ${shot ? 'cover' : ''}`} eager />
          {shots.length > 1 && <div className="thumbs">{shots.map((s, i) => <button key={s} type="button" aria-pressed={i === shot} aria-label={i ? 'On-foot photo' : 'Product photo'} onClick={() => setShot(i)}><Img name={s} alt="" sizes="64px" /></button>)}</div>}
        </div>
        <div className="quick__info">
          <p className="eyebrow">{product.type}</p>
          <h2 className="display display--m">{product.name}</h2>
          <p className="price">{format(product.price)}</p>
          <p>{product.description}</p>
          <Swatches product={product} value={variantId} onChange={setVariant} />
          <SizePicker product={product} value={size} onChange={(n) => { setSize(n); setError(''); }} />
          <GuideLink gender={product.gender} size={size} />
          <p className="error" role="alert">{error}</p>
          <div className="row">
            <ProgressButton className="btn btn--ink grow" disabled={!Object.values(product.stock).some(Boolean)} check={() => { if (!size) setError('Please select a size first.'); return !!size; }} run={() => add({ id: product.id, variant: variantId, size, qty: 1 })}>{Object.values(product.stock).some(Boolean) ? 'Add to Bag' : 'Sold out'}</ProgressButton>
            <WishButton product={product} />
          </div>
          <Link href={`/product/${product.id}`} className="textlink" onClick={() => setQuick(null)}>View Full Details <FontAwesomeIcon icon={faArrowRight} /></Link>
        </div>
      </div>
    </Dialog>
  );
}

function SizeGuide({ initial }: { initial: Gender }) {
  const { setGuide } = useStore();
  const [g, setG] = useState(initial);
  return (
    <Dialog label="Size guide" className="dialog--guide" onClose={() => setGuide(null)}>
      <h2 className="display display--m">Size guide</h2>
      <div className="tabs" role="group" aria-label="Sizing for">
        <Glide active="[aria-pressed=true]" />
        {(['women', 'men'] as const).map((x) => <button key={x} type="button" aria-pressed={g === x} onClick={() => setG(x)}>{x === 'men' ? "Men's" : "Women's"}</button>)}
      </div>
      <table className="table">
        <caption className="sr-only">{g === 'men' ? "Men's" : "Women's"} footwear sizes</caption>
        <thead><tr><th scope="col">EU</th><th scope="col">UK</th><th scope="col">US</th><th scope="col">Foot length (cm)</th></tr></thead>
        <tbody>{SIZE_CHART[g].map((r) => <tr key={r.eu}><th scope="row">{r.eu}</th><td>{r.uk}</td><td>{r.us}</td><td>{r.cm}</td></tr>)}</tbody>
      </table>
      <p className="muted small">Stand on paper, mark your heel and longest toe, and measure the distance. Conversions are approximate guidance and apply to all AVENOR {g === 'men' ? "men's" : "women's"} styles.</p>
    </Dialog>
  );
}

const SUGGESTIONS = ['Sneakers', 'Black', 'Loafer', 'Heel', 'Tan', 'Boots'];
function Search() {
  const { setPanel, format } = useStore();
  const router = useRouter();
  const [q, setQ] = useState('');
  const [active, setActive] = useState(-1);
  const recent = usePersisted('avenor.searches', strings);
  const results = q.trim() ? search(q).slice(0, 6) : [];
  const remember = () => { if (q.trim()) save('avenor.searches', [q.trim(), ...recent.filter((r) => r !== q.trim())].slice(0, 5)); };
  const go = (href: string) => { remember(); setPanel(null); router.push(href); };
  return (
    <Dialog label="Search" className="dialog--search" onClose={() => setPanel(null)}>
      <form role="search" className="search" onSubmit={(e) => { e.preventDefault(); go(results[active] ? `/product/${results[active].id}` : `/shop?q=${encodeURIComponent(q.trim())}`); }}>
        <FontAwesomeIcon icon={faMagnifyingGlass} />
        <input autoFocus value={q} placeholder="Search name, type, colour" aria-label="Search products" role="combobox" aria-expanded={results.length > 0} aria-controls="search-results" aria-activedescendant={results[active] ? `sr-${results[active].id}` : undefined}
          onChange={(e) => { setQ(e.target.value); setActive(-1); }}
          onKeyDown={(e) => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => (results.length ? (a + (e.key === 'ArrowDown' ? 1 : a < 0 ? 0 : -1) + results.length) % results.length : -1)); } }} />
        {q && <button type="button" className="textbtn" onClick={() => setQ('')}>Clear</button>}
      </form>
      <ul className="results" id="search-results" role="listbox">
        {results.map((p, i) => (
          <li key={p.id} id={`sr-${p.id}`} role="option" aria-selected={i === active}>
            <button type="button" onClick={() => go(`/product/${p.id}`)}>
              <Img name={p.variants[0].image} alt="" sizes="72px" />
              <span><b>{p.name}</b><small>{p.type} · {p.variants[0].name}</small></span>
              <span>{format(p.price)}</span>
            </button>
          </li>
        ))}
      </ul>
      {q && !results.length && <p className="muted" role="status">Nothing matches “{q}”. Try one of these instead.</p>}
      {recent.length > 0 && !results.length && <div className="chips"><span className="eyebrow">Recent</span>{recent.map((r) => <button key={r} type="button" className="chip" onClick={() => setQ(r)}>{r}</button>)}<button type="button" className="textbtn" onClick={() => save('avenor.searches', [])}>Clear recent</button></div>}
      {!results.length && <div className="chips"><span className="eyebrow">Try</span>{SUGGESTIONS.map((s) => <button key={s} type="button" className="chip" onClick={() => setQ(s)}>{s}</button>)}</div>}
      {!q && <div className="chips"><span className="eyebrow">Categories</span>{CATEGORIES.map((c) => <Link key={c.slug} className="chip" href={`/category/${c.slug}`} onClick={() => setPanel(null)}>{c.name}</Link>)}</div>}
      {results.length > 0 && <button type="button" className="textbtn" onClick={() => go(`/shop?q=${encodeURIComponent(q.trim())}`)}>See all {search(q).length} of {PRODUCTS.length} products</button>}
    </Dialog>
  );
}

function Menu() {
  const { setPanel, currency, setCurrency, wishlist } = useStore();
  const close = () => setPanel(null);
  return (
    <Dialog label="Menu" className="dialog--menu" onClose={close}>
      <p className="menu__brand">AVENOR</p>
      <nav className="menu" aria-label="Mobile">
        {[...NAV, { href: '/shop', label: 'Shop All' }].map((n) => <Link key={n.href} href={n.href} onClick={close}>{n.label}<FontAwesomeIcon icon={faArrowRight} /></Link>)}
      </nav>
      <Link href="/finder" className="menu__fit" onClick={close}>
        <Img name="court" alt="" sizes="90px" />
        <span><b>Find Your Fit</b><small>Five questions, your best pairs</small></span>
        <FontAwesomeIcon icon={faArrowRight} />
      </Link>
      <div className="menu__foot">
        <Link href="/account" onClick={close}><FontAwesomeIcon icon={faUser} /> Account</Link>
        <Link href="/wishlist" onClick={close}><FontAwesomeIcon icon={faHeart} /> Wishlist ({wishlist.length})</Link>
        <label><span>Currency</span><select value={currency} onChange={(e) => setCurrency(e.target.value as Currency)}>{Object.keys(CURRENCIES).map((c) => <option key={c}>{c}</option>)}</select></label>
      </div>
    </Dialog>
  );
}

export function Overlays() {
  const { panel, quick, guide, toast, setPanel, setQuick } = useStore();
  const path = usePathname();
  useEffect(() => { setPanel(null); setQuick(null); }, [path, setPanel, setQuick]);
  const product = quick ? getProduct(quick) : null;
  return (
    <>
      {panel === 'cart' && <Dialog label="Shopping bag" className="dialog--drawer" onClose={() => setPanel(null)}><h2 className="display display--s">Your bag</h2><CartContents compact /></Dialog>}
      {panel === 'search' && <Search />}
      {panel === 'menu' && <Menu />}
      {product && <QuickView key={product.id} product={product} />}
      {guide && <SizeGuide initial={guide} />}
      <p className={`toast ${toast ? 'toast--on' : ''}`} role="status" aria-live="polite">{toast}</p>
    </>
  );
}
