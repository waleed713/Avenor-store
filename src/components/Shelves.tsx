'use client';
import { getProduct, type Product } from '@/data/products';
import { ProductCard } from './ProductCard';
import { useStore } from './Store';

export function Rail({ products, title }: { products: Product[]; title: string }) {
  if (!products.length) return null;
  return (
    <section className="wrap section" aria-label={title}>
      <h2 className="display display--m">{title}</h2>
      <div className="rail">{products.map((p) => <ProductCard key={p.id} product={p} />)}</div>
    </section>
  );
}
export function Recent({ exclude }: { exclude?: string }) {
  const { recent } = useStore();
  return <Rail title="Recently viewed" products={recent.filter((id) => id !== exclude).map((id) => getProduct(id)!)} />;
}
