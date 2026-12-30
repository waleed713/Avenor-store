import { CURRENCIES, DELIVERY_METHODS, FREE_SHIPPING_THRESHOLD, PROMOS, type Currency, type DeliveryId } from '@/data/config';
import { getProduct } from '@/data/products';

export interface CartLine { id: string; variant: string; size: number; qty: number }
export const MAX_QTY = 6;
export const lineKey = (l: CartLine) => `${l.id}|${l.variant}|${l.size}`;

/** Drops unknown products, variants and sizes, merges duplicates and clamps quantity to stock. */
export function sanitizeCart(input: unknown): CartLine[] {
  if (!Array.isArray(input)) return [];
  const out = new Map<string, CartLine>();
  for (const raw of input.slice(0, 50)) {
    if (!raw || typeof raw !== 'object') continue;
    const { id, variant, size, qty } = raw as Record<string, unknown>;
    if (typeof id !== 'string' || typeof variant !== 'string' || typeof size !== 'number' || !Number.isInteger(qty)) continue;
    const p = getProduct(id);
    if (!p || !p.variants.some((v) => v.id === variant) || !p.stock[size] || (qty as number) < 1) continue;
    const line = { id, variant, size, qty: qty as number };
    const k = lineKey(line);
    line.qty = Math.min(MAX_QTY, p.stock[size], (out.get(k)?.qty ?? 0) + line.qty);
    out.set(k, line);
  }
  return [...out.values()];
}

/** Single source of truth for totals, used by the browser for display and by the server to verify. */
export function totals(lines: CartLine[], promo = '', delivery: DeliveryId = 'standard') {
  const subtotal = lines.reduce((s, l) => s + (getProduct(l.id)?.price ?? 0) * l.qty, 0);
  const rate = Object.hasOwn(PROMOS, promo) ? PROMOS[promo] : 0;
  const discount = Math.round(subtotal * rate);
  const method = DELIVERY_METHODS.find((m) => m.id === delivery) ?? DELIVERY_METHODS[0];
  const free = method.freeOverThreshold && subtotal - discount >= FREE_SHIPPING_THRESHOLD;
  const shipping = !lines.length || free ? 0 : method.price;
  return { subtotal, discount, shipping, total: subtotal - discount + shipping };
}

export function money(cents: number, currency: Currency) {
  const c = CURRENCIES[currency];
  return new Intl.NumberFormat(c.locale, { style: 'currency', currency }).format((cents * c.rate) / 100);
}
