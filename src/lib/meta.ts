import type { Metadata } from 'next';

export function meta(title: string, description: string, path: string, image = '/img/hero-1344.webp'): Metadata {
  return {
    title, description, alternates: { canonical: path },
    openGraph: { title: `${title} | AVENOR`, description, url: path, siteName: 'AVENOR', images: [image], type: 'website' },
    twitter: { card: 'summary_large_image', title: `${title} | AVENOR`, description, images: [image] },
  };
}
