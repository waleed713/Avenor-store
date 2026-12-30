import Link from 'next/link';
import { SITE_URL } from '@/data/config';
import { Img } from './Img';

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}
export function Crumbs({ trail }: { trail: [string, string][] }) {
  const all: [string, string][] = [['Home', '/'], ...trail];
  return (
    <>
      <nav className="wrap crumbs" aria-label="Breadcrumb"><ol>{all.map(([n, h], i) => <li key={h}>{i < all.length - 1 ? <Link href={h}>{n}</Link> : <span aria-current="page">{n}</span>}</li>)}</ol></nav>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: all.map(([name, h], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE_URL + h })) }} />
    </>
  );
}
/** Page heading with the signature highlighted second line. */
export function PageHead({ eyebrow, title, mark, text, image, alt }: { eyebrow: string; title: string; mark?: string; text?: string; image?: string; alt?: string }) {
  return (
    <header className={`pagehead ${image ? 'pagehead--image' : ''}`}>
      {image && <Img name={image} alt={alt ?? ''} sizes="100vw" className="pagehead__bg" eager />}
      <div className="wrap pagehead__text">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="display display--xl"><span>{title}</span>{mark && <> <span className="mark">{mark}</span></>}</h1>
        {text && <p>{text}</p>}
      </div>
    </header>
  );
}
