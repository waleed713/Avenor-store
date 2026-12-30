'use client';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import { CURRENCIES, type Currency } from '@/data/config';
import { getProduct } from '@/data/products';
import { lineKey, money, sanitizeCart, type CartLine } from '@/lib/pricing';

/* Small persistent store over localStorage: safe on the server, synced across tabs. */
const memory = new Map<string, string>();
const listeners = new Set<() => void>();
const read = (k: string) => { try { return localStorage.getItem(k) ?? memory.get(k) ?? ''; } catch { return memory.get(k) ?? ''; } };
function write(k: string, v: unknown) {
  const s = JSON.stringify(v); memory.set(k, s);
  try { localStorage.setItem(k, s); } catch { /* storage blocked: keep in memory */ }
  listeners.forEach((l) => l());
}
const subscribe = (l: () => void) => { listeners.add(l); window.addEventListener('storage', l); return () => { listeners.delete(l); window.removeEventListener('storage', l); }; };
export function usePersisted<T>(key: string, parse: (v: unknown) => T): T {
  const raw = useSyncExternalStore(subscribe, () => read(key), () => '');
  return useMemo(() => { try { return parse(raw ? JSON.parse(raw) : null); } catch { return parse(null); } }, [raw, parse]);
}
const ids = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string' && !!getProduct(x)) : []);
export const strings = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string').slice(0, 5) : []);
const asCurrency = (v: unknown): Currency => (typeof v === 'string' && v in CURRENCIES ? (v as Currency) : 'USD');
const asPromo = (v: unknown) => (typeof v === 'string' ? v : '');
export const save = write;
export interface SavedOrder { orderId: string; lines: CartLine[]; total: number; date: string }
export const parseOrders = (v: unknown): SavedOrder[] => (Array.isArray(v) ? v.filter((o) => o && typeof o.orderId === 'string').slice(0, 10).map((o) => ({ orderId: o.orderId, lines: sanitizeCart(o.lines), total: Number(o.total) || 0, date: String(o.date ?? '') })) : []);
export const parseSizes = (v: unknown): { women: number; men: number } => { const o = (v ?? {}) as Record<string, unknown>; return { women: Number(o.women) || 0, men: Number(o.men) || 0 }; };

type Panel = 'cart' | 'search' | 'menu' | null;
interface Ctx {
  cart: CartLine[]; wishlist: string[]; recent: string[]; currency: Currency; promo: string; count: number;
  panel: Panel; quick: string | null; guide: 'men' | 'women' | null; toast: string;
  format: (cents: number) => string;
  add: (l: CartLine) => void; addOrder: (o: SavedOrder) => void; update: (key: string, patch: Partial<CartLine>) => void; remove: (key: string) => void; clear: () => void;
  toggleWish: (id: string) => void; viewed: (id: string) => void;
  setCurrency: (c: Currency) => void; setPromo: (p: string) => void;
  setPanel: (p: Panel) => void; setQuick: (id: string | null) => void; setGuide: (g: 'men' | 'women' | null) => void; notify: (m: string) => void;
}
const StoreContext = createContext<Ctx | null>(null);
export const useStore = () => useContext(StoreContext)!;

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const cart = usePersisted('avenor.cart', sanitizeCart);
  const wishlist = usePersisted('avenor.wish', ids);
  const recent = usePersisted('avenor.recent', ids);
  const currency = usePersisted('avenor.currency', asCurrency);
  const promo = usePersisted('avenor.promo', asPromo);
  const [panel, setPanel] = useState<Panel>(null);
  const [quick, setQuick] = useState<string | null>(null);
  const [guide, setGuide] = useState<'men' | 'women' | null>(null);
  const [toast, setToast] = useState('');
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(''), 2600); return () => clearTimeout(t); }, [toast]);

  const current = () => { try { return sanitizeCart(JSON.parse(read('avenor.cart') || '[]')); } catch { return []; } };
  const add = useCallback((l: CartLine) => {
    write('avenor.cart', sanitizeCart([...current(), l]));
    setQuick(null); setPanel('cart'); setToast(`${getProduct(l.id)?.name}, EU ${l.size} added to your bag`);
  }, []);
  const update = useCallback((key: string, patch: Partial<CartLine>) => write('avenor.cart', sanitizeCart(current().map((l) => (lineKey(l) === key ? { ...l, ...patch } : l)))), []);
  const remove = useCallback((key: string) => write('avenor.cart', current().filter((l) => lineKey(l) !== key)), []);
  const viewed = useCallback((id: string) => { let list: string[] = []; try { list = ids(JSON.parse(read('avenor.recent') || '[]')); } catch {} write('avenor.recent', [id, ...list.filter((x) => x !== id)].slice(0, 8)); }, []);

  const value: Ctx = {
    cart, wishlist, recent, currency, promo, count: cart.reduce((s, l) => s + l.qty, 0), panel, quick, guide, toast,
    format: (c) => money(c, currency), add,
    addOrder: (o) => { let list: SavedOrder[] = []; try { list = parseOrders(JSON.parse(read('avenor.orders') || '[]')); } catch {} write('avenor.orders', [o, ...list].slice(0, 10)); }, update, remove, clear: () => { write('avenor.cart', []); write('avenor.promo', ''); },
    toggleWish: (id) => { const on = wishlist.includes(id); write('avenor.wish', on ? wishlist.filter((x) => x !== id) : [...wishlist, id]); setToast(on ? 'Removed from wishlist' : 'Saved to wishlist'); },
    viewed, setCurrency: (c) => write('avenor.currency', c), setPromo: (p) => write('avenor.promo', p),
    setPanel, setQuick, setGuide, notify: setToast,
  };
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
