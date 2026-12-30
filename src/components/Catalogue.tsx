'use client';
import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass, faSliders } from '@fortawesome/free-solid-svg-icons';
import { CATEGORIES, PRODUCTS } from '@/data/products';
import { ALL_EU } from '@/data/sizes';
import { applyFilters, COLOURS, EMPTY, MAX_PRICE, type Filters } from '@/lib/catalogue';
import { Dialog } from './Dialog';
import { ProductCard } from './ProductCard';
import { useStore } from './Store';

/** `locked` filters come from the page (e.g. Men) and survive "Clear all". */
export function Catalogue({ locked = {}, initial = {} }: { locked?: Partial<Filters>; initial?: Partial<Filters> }) {
  const { format } = useStore();
  const [f, setF] = useState<Filters>({ ...EMPTY, ...initial, ...locked });
  const [open, setOpen] = useState(false);
  const set = (p: Partial<Filters>) => setF((x) => ({ ...x, ...p }));
  const list = applyFilters(f);
  const scope = PRODUCTS.filter((p) => (!locked.gender || p.gender === locked.gender) && p.released >= (locked.since ?? '') && (!locked.category || p.categories.includes(locked.category)));
  const cats = CATEGORIES.filter((c) => scope.some((p) => p.categories.includes(c.slug)));
  const active = [f.gender && !locked.gender, f.size, f.colour, f.maxPrice < MAX_PRICE, f.available].filter(Boolean).length;
  const clear = () => setF({ ...EMPTY, ...locked, sort: f.sort });

  const controls = (
    <div className="filters">
      {!locked.gender && <label>Gender<select value={f.gender} onChange={(e) => set({ gender: e.target.value as Filters['gender'] })}><option value="">All</option><option value="men">Men</option><option value="women">Women</option></select></label>}
      <label>Shoe size (EU)<select value={f.size} onChange={(e) => set({ size: Number(e.target.value) })}><option value={0}>Any</option>{ALL_EU.map((s) => <option key={s} value={s}>{s}</option>)}</select></label>
      <label>Colour<select value={f.colour} onChange={(e) => set({ colour: e.target.value })}><option value="">Any</option>{COLOURS.map(([k, n]) => <option key={k} value={k}>{n}</option>)}</select></label>
      <label>Up to {format(f.maxPrice)}<input type="range" min={12500} max={MAX_PRICE} step={500} value={f.maxPrice} onChange={(e) => set({ maxPrice: Number(e.target.value) })} /></label>
      <label className="check"><input type="checkbox" checked={f.available} onChange={(e) => set({ available: e.target.checked })} /> In stock only</label>
    </div>
  );

  return (
    <section className="wrap catalogue" aria-label="Products">
      {!locked.category && cats.length > 1 && (
        <div className="chips" role="group" aria-label="Category">
          <button type="button" className="chip" aria-pressed={!f.category} onClick={() => set({ category: '' })}>All <sup>{scope.length}</sup></button>
          {cats.map((c) => <button key={c.slug} type="button" className="chip" aria-pressed={f.category === c.slug} onClick={() => set({ category: c.slug })}>{c.name} <sup>{scope.filter((p) => p.categories.includes(c.slug)).length}</sup></button>)}
        </div>
      )}
      <div className="toolbar">
        <label className="toolbar__search"><FontAwesomeIcon icon={faMagnifyingGlass} /><input type="search" value={f.q} placeholder="Search this collection" aria-label="Search this collection" onChange={(e) => set({ q: e.target.value })} /></label>
        <p role="status" data-testid="count"><b>{list.length}</b> {list.length === 1 ? 'product' : 'products'}</p>
        <button type="button" className="btn btn--line btn--small toolbar__filter" onClick={() => setOpen(true)}><FontAwesomeIcon icon={faSliders} /> Filters{active ? ` (${active})` : ''}</button>
        <label className="toolbar__sort"><span className="sr-only">Sort by</span><select value={f.sort} onChange={(e) => set({ sort: e.target.value as Filters['sort'] })}><option value="newest">Newest</option><option value="popular">Most popular</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option></select></label>
      </div>
      <div className="toolbar__inline">{controls}</div>
      {(active > 0 || f.q || (f.category && !locked.category)) && <button type="button" className="textbtn" onClick={clear}>Clear all filters</button>}
      {open && <Dialog label="Filters" className="dialog--drawer" onClose={() => setOpen(false)}><h2 className="display display--s">Filters</h2>{controls}<div className="row"><button type="button" className="btn btn--line" onClick={clear}>Clear all</button><button type="button" className="btn btn--ink grow" onClick={() => setOpen(false)}>Show {list.length}</button></div></Dialog>}
      {list.length ? <div className="grid">{list.map((p) => <ProductCard key={p.id} product={p} />)}</div> : (
        <div className="empty"><h2 className="display display--m">No pairs match yet</h2><p>Try a different size or colour, or reset everything.</p><button type="button" className="btn btn--ink" onClick={clear}>Clear all filters</button></div>
      )}
    </section>
  );
}
