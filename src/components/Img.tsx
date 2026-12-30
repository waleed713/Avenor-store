import manifest from '@/data/images.json';

type Entry = { w: number; h: number; widths: number[] };
export function Img({ name, alt, sizes, className, eager }: { name: string; alt: string; sizes: string; className?: string; eager?: boolean }) {
  const m = (manifest as Record<string, Entry>)[name];
  return (
    <img className={className} src={`/img/${name}-${m.widths.at(-1)}.webp`} srcSet={m.widths.map((w) => `/img/${name}-${w}.webp ${w}w`).join(', ')}
      sizes={sizes} width={m.w} height={m.h} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async" />
  );
}
