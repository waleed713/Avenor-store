import { SIZE_CHART, type Gender } from './sizes';

export const CATEGORIES = [
  { slug: 'sneakers', name: 'Sneakers', line: 'Clean low profiles for every day.' },
  { slug: 'formal', name: 'Formal Shoes', line: 'Sharp lines for considered dressing.' },
  { slug: 'loafers', name: 'Loafers', line: 'Easy on, never undone.' },
  { slug: 'sandals', name: 'Sandals', line: 'Barely there, fully considered.' },
  { slug: 'heels', name: 'Heels', line: 'A pointed statement after dark.' },
  { slug: 'slides', name: 'Slides', line: 'The quiet end of the day.' },
  { slug: 'boots', name: 'Boots', line: 'A long, clean silhouette.' },
] as const;
export type Category = (typeof CATEGORIES)[number]['slug'];
export type Style = 'everyday' | 'refined' | 'evening' | 'relaxed';

export interface Variant { id: string; name: string; swatch: string; image: string; worn?: string }
export interface Product {
  id: string; name: string; gender: Gender; categories: Category[]; type: string; style: Style;
  price: number; released: string; popularity: number; flagship: boolean;
  variants: Variant[];
  stock: Record<number, number>;
  summary: string; description: string; details: string[];
}

const stock = (g: Gender, out: number[] = [], qty = 6) =>
  Object.fromEntries(SIZE_CHART[g].map((r) => [r.eu, out.includes(r.eu) ? 0 : qty]));

/* Add a colour by adding a variant with its own real photo. Add `worn` only when the model photo shows that exact shoe. */
export const PRODUCTS: Product[] = [
  { id: 'the-court', name: 'THE COURT', gender: 'men', categories: ['sneakers'], type: 'Low-top leather sneaker', style: 'everyday',
    price: 18500, released: '2026-12-10', popularity: 98, flagship: true,
    variants: [{ id: 'off-white', name: 'Off-white', swatch: 'offwhite', image: 'court', worn: 'court-worn' }], stock: stock('men', [46]),
    summary: 'A contemporary everyday essential in off-white.',
    description: 'THE COURT keeps the low-top sneaker quiet: a smooth off-white upper, tonal laces and a warm cream sole. It sits naturally under relaxed tailoring, denim or chinos.',
    details: ['Low-top lace-up silhouette', 'Smooth leather-look upper', 'Tonal cream sole', 'Wear with tailoring or denim'] },
  { id: 'noire', name: 'NOIRE', gender: 'women', categories: ['heels'], type: 'Pointed-toe stiletto heel', style: 'evening',
    price: 22500, released: '2026-12-18', popularity: 94, flagship: true,
    variants: [{ id: 'black', name: 'Black', swatch: 'black', image: 'noire', worn: 'noire-worn' }], stock: stock('women', [35]),
    summary: 'A pointed black stiletto made for the evening.',
    description: 'NOIRE draws one unbroken line from pointed toe to slender heel. The low-cut topline lengthens the leg, and the black finish works with evening dresses and sharp trousers alike.',
    details: ['Pointed toe', 'Slim stiletto heel', 'Low-cut slip-on topline', 'Wear for dinners, events and the office'] },
  { id: 'milano', name: 'MILANO', gender: 'men', categories: ['loafers', 'formal'], type: 'Penny loafer', style: 'refined',
    price: 21000, released: '2026-11-28', popularity: 96, flagship: true,
    variants: [{ id: 'chocolate', name: 'Dark chocolate', swatch: 'chocolate', image: 'milano', worn: 'milano-worn' }], stock: stock('men', [39]),
    summary: 'A refined penny loafer in dark chocolate.',
    description: 'MILANO pairs the classic penny strap with a rounded toe and deep chocolate finish. It moves easily between linen trousers on the weekend and a suit during the week.',
    details: ['Penny strap across the vamp', 'Rounded apron toe', 'Low stacked-look heel', 'Wear with or without visible socks'] },
  { id: 'sol', name: 'SOL', gender: 'women', categories: ['sandals'], type: 'Flat leather sandal', style: 'relaxed',
    price: 14500, released: '2026-12-22', popularity: 90, flagship: true,
    variants: [{ id: 'tan', name: 'Tan', swatch: 'tan', image: 'sol' }], stock: stock('women', [42]),
    summary: 'A pared-back tan sandal for warm days.',
    description: 'SOL is reduced to the essentials: a slim toe band, an ankle strap with a small buckle and a flat footbed in warm tan. An easy partner for linen, cotton dresses and holiday packing.',
    details: ['Slim front band', 'Buckled ankle strap', 'Flat profile', 'Wear with dresses and wide trousers'] },
  { id: 'ease', name: 'EASE', gender: 'men', categories: ['slides'], type: 'Leather slide', style: 'relaxed',
    price: 12500, released: '2026-11-15', popularity: 88, flagship: true,
    variants: [{ id: 'taupe', name: 'Warm taupe', swatch: 'taupe', image: 'ease' }], stock: stock('men'),
    summary: 'A minimal slide in warm taupe.',
    description: 'EASE is a single broad strap over a shaped footbed, finished with a light sole edge. Made as a simple choice for home, travel and warm-weather errands.',
    details: ['Single wide strap', 'Shaped open footbed', 'Contrast sole edge', 'Wear around home, pool or city'] },
  { id: 'onyx', name: 'ONYX', gender: 'men', categories: ['loafers', 'formal'], type: 'Polished penny loafer', style: 'refined',
    price: 23000, released: '2026-10-20', popularity: 82, flagship: false,
    variants: [{ id: 'black', name: 'Black', swatch: 'black', image: 'onyx' }], stock: stock('men', [40]),
    summary: 'A high-shine black penny loafer.',
    description: 'ONYX has an elongated soft-square toe and a glossy black finish that reads sharp with suiting. The penny strap keeps it classic.',
    details: ['Soft-square toe', 'High-shine black finish', 'Penny strap', 'Wear with suits and evening trousers'] },
  { id: 'regent', name: 'REGENT', gender: 'men', categories: ['formal'], type: 'Cap-toe Oxford', style: 'refined',
    price: 24500, released: '2026-10-05', popularity: 80, flagship: false,
    variants: [{ id: 'brown', name: 'Burnished brown', swatch: 'brown', image: 'regent' }], stock: stock('men'),
    summary: 'A cap-toe Oxford in burnished brown.',
    description: 'REGENT is the formal lace-up in its clearest shape, with closed lacing, a stitched toe cap and a rich brown finish suited to navy and grey tailoring.',
    details: ['Closed-lace Oxford construction', 'Stitched cap toe', 'Burnished brown finish', 'Wear for work and occasions'] },
  { id: 'mason', name: 'MASON', gender: 'men', categories: ['boots'], type: 'Chelsea boot', style: 'everyday',
    price: 26000, released: '2026-12-01', popularity: 85, flagship: false,
    variants: [{ id: 'black', name: 'Black', swatch: 'black', image: 'mason' }], stock: stock('men', [39, 46]),
    summary: 'A sleek black Chelsea boot.',
    description: 'MASON has elastic side panels, a heel pull tab and a slim profile that sits cleanly under straight trousers.',
    details: ['Elastic side gussets', 'Heel pull tab', 'Slim toe profile', 'Wear with denim or tailoring'] },
  { id: 'claret', name: 'CLARET', gender: 'women', categories: ['heels'], type: 'Pointed kitten heel', style: 'evening',
    price: 19500, released: '2026-09-12', popularity: 76, flagship: false,
    variants: [{ id: 'burgundy', name: 'Burgundy', swatch: 'burgundy', image: 'claret' }], stock: stock('women', [], 0),
    summary: 'A burgundy kitten heel with a V-cut vamp.',
    description: 'CLARET combines a sharp toe, a V-shaped vamp and a low slender heel in deep burgundy, for polish without height.',
    details: ['V-cut vamp', 'Pointed toe', 'Low kitten heel', 'Currently sold out'] },
];

export const getProduct = (id: string) => PRODUCTS.find((p) => p.id === id);
export const inStock = (p: Product) => Object.values(p.stock).some((q) => q > 0);
