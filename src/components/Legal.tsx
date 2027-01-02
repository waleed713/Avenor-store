import Link from 'next/link';
import { STORE } from '@/data/config';
import { Crumbs, PageHead } from './Page';

export interface Section { id: string; title: string; body: string[] }

/** Shared layout for policy pages: a contents list beside numbered sections. */
export function LegalPage({ name, path, title, mark, intro, sections }: { name: string; path: string; title: string; mark: string; intro: string; sections: Section[] }) {
  return (
    <>
      <Crumbs trail={[[name, path]]} />
      <PageHead eyebrow="Legal · Updated 31 December 2026" title={title} mark={mark} text={intro} />
      <div className="wrap section legal">
        <nav aria-label="On this page"><ol>{sections.map((s) => <li key={s.id}><a href={`#${s.id}`}>{s.title}</a></li>)}</ol></nav>
        <div>
          {sections.map((s) => <section key={s.id} id={s.id}><h2>{s.title}</h2>{s.body.map((p) => <p key={p}>{p}</p>)}</section>)}
          <section><h2>Contact us</h2><address>{STORE.studio.join(', ')}<br />{STORE.phone}</address><p><Link href="/contact" className="textlink">Go to the contact page</Link></p></section>
        </div>
      </div>
    </>
  );
}
