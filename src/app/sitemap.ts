import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/data/config';
import { CATEGORIES, PRODUCTS } from '@/data/products';
export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/shop', '/new-arrivals', '/men', '/women', '/collections', '/story', '/finder', '/shipping-returns', '/contact', '/privacy', '/terms', ...CATEGORIES.map((c) => `/category/${c.slug}`), ...PRODUCTS.map((p) => `/product/${p.id}`)].map((p) => ({ url: SITE_URL + p }));
}
