import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { Img } from './Img';

export const Arrow = () => <FontAwesomeIcon icon={faArrowRight} />;

export function Philosophy() {
  const pillars = [
    ['Fit first', 'EU, UK, US and centimetres sit beside every pair, so you choose your size with confidence.'],
    ['Quiet design', 'Clean lines and a restrained palette that work with what you already own.'],
    ['Every day', 'Shapes chosen to be worn often, from the first meeting to the last errand.'],
  ];
  return (
    <section className="panel philo" aria-labelledby="philo-h">
      <figure className="philo__media" data-reveal><Img name="story" alt="Brown lace-up shoes mid-stride across sunlit stone" sizes="(max-width: 900px) 92vw, 45vw" /></figure>
      <div className="philo__body">
        <p className="eyebrow">Our philosophy</p>
        <h2 id="philo-h" className="display display--xl">Comfort is not a <span className="mark">compromise.</span></h2>
        <p className="lead">A shoe should earn its place in your day: a shape you want to be seen in, and a fit you have considered before you buy.</p>
        <dl className="philo__list">{pillars.map(([t, d], i) => <div key={t} data-reveal><dt><span>{String(i + 1).padStart(2, '0')}</span>{t}</dt><dd>{d}</dd></div>)}</dl>
        <Link href="/story" className="textlink">Read our story <Arrow /></Link>
      </div>
    </section>
  );
}

export function Finale() {
  return (
    <section className="panel finale" aria-labelledby="finale-h">
      <Img name="finale" alt="A dark brown lace-up shoe on a travertine plinth" sizes="(max-width: 800px) 220vw, 100vw" />
      <div className="finale__body" data-reveal>
        <p className="eyebrow">The AVENOR edit</p>
        <h2 id="finale-h" className="display display--l">Find your next everyday essential.</h2>
        <div className="actions"><Link href="/shop" className="btn btn--ink">Explore the Collection <Arrow /></Link><Link href="/finder" className="btn btn--line">Find Your Fit</Link></div>
      </div>
    </section>
  );
}
