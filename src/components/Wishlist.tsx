'use client';
import Link from 'next/link';
import { getProduct } from '@/data/products';
import { ProductCard } from './ProductCard';
import { useStore } from './Store';

export function Wishlist() {
  const { wishlist } = useStore();
  if (!wishlist.length) return <div className="wrap empty"><p>Nothing saved yet. Tap the heart on any pair to keep it here.</p><Link href="/shop" className="btn btn--ink">Explore the Collection</Link></div>;
  return <div className="wrap section grid">{wishlist.map((id) => <ProductCard key={id} product={getProduct(id)!} />)}</div>;
}
