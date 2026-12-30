import { CATEGORIES, PRODUCTS, inStock, type Category, type Product, type Style } from '@/data/products';
import type { Gender } from '@/data/sizes';

export interface Filters { q: string; gender: '' | Gender; category: '' | Category; size: number; colour: string; maxPrice: number; available: boolean; sort: 'newest' | 'price-asc' | 'price-desc' | 'popular'; since: string }
export const MAX_PRICE = Math.max(...PRODUCTS.map((p) => p.price));
export const EMPTY: Filters = { q: '', gender: '', category: '', size: 0, colour: '', maxPrice: MAX_PRICE, available: false, sort: 'newest', since: '' };

const haystack = (p: Product) => [p.name, p.type, p.gender === 'men' ? "men mens men's" : "women womens women's", ...p.categories.flatMap((c) => [c, CATEGORIES.find((x) => x.slug === c)!.name]), ...p.variants.map((v) => v.name), p.style].join(' ').toLowerCase();

export function search(q: string, list = PRODUCTS) {
  const terms = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return list.filter((p) => { const words = haystack(p).split(/[\s-]+/); return terms.every((t) => words.some((w) => w.startsWith(t))); });
}

export function applyFilters(f: Filters) {
  const list = search(f.q).filter((p) =>
    (!f.gender || p.gender === f.gender) && p.released >= f.since &&
    (!f.category || p.categories.includes(f.category)) &&
    (!f.size || p.stock[f.size] > 0) &&
    (!f.colour || p.variants.some((v) => v.swatch === f.colour)) &&
    p.price <= f.maxPrice && (!f.available || inStock(p)));
  const by = { newest: (a: Product, b: Product) => b.released.localeCompare(a.released), 'price-asc': (a: Product, b: Product) => a.price - b.price, 'price-desc': (a: Product, b: Product) => b.price - a.price, popular: (a: Product, b: Product) => b.popularity - a.popularity };
  return list.sort(by[f.sort]);
}

/** Rule-based recommendations (no AI service). Gender is strict; other answers add weight. */
export function recommend(a: { gender: Gender; category: Category | ''; style: Style | ''; size: number; colour: string }) {
  return PRODUCTS.filter((p) => p.gender === a.gender && inStock(p))
    .map((p) => {
      const why: string[] = []; let score = 0;
      if (a.category && p.categories.includes(a.category)) { score += 5; why.push('your footwear type'); }
      if (a.style && p.style === a.style) { score += 3; why.push('your style'); }
      if (a.size && p.stock[a.size] > 0) { score += 2; why.push(`EU ${a.size} in stock`); }
      if (a.colour && p.variants.some((v) => v.swatch === a.colour)) { score += 2; why.push('your colour'); }
      return { product: p, why, score };
    })
    .filter((r) => !a.size || r.product.stock[a.size] > 0)
    .sort((x, y) => y.score - x.score || y.product.popularity - x.product.popularity).slice(0, 3);
}

export const COLOURS = Array.from(new Map(PRODUCTS.flatMap((p) => p.variants.map((v) => [v.swatch, v.name]))));
