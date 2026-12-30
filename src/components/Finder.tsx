'use client';
import { useEffect, useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faArrowRight, faRotateLeft } from '@fortawesome/free-solid-svg-icons';
import { CATEGORIES, PRODUCTS, type Category, type Style } from '@/data/products';
import { SIZE_CHART, type Gender } from '@/data/sizes';
import { recommend } from '@/lib/catalogue';
import { Img } from './Img';
import { ProductCard } from './ProductCard';

type Answers = { gender: Gender; category: Category | ''; style: Style | ''; size: number; colour: string };
const START: Answers = { gender: 'women', category: '', style: '', size: 0, colour: '' };
interface Option { value: string | number; label: string; hint?: string; image?: string; swatch?: string }
const STYLES: Option[] = [
  { value: 'everyday', label: 'Everyday', hint: 'Easy with denim and chinos' }, { value: 'refined', label: 'Refined', hint: 'Sharp with tailoring' },
  { value: 'evening', label: 'Evening', hint: 'For dinners and occasions' }, { value: 'relaxed', label: 'Relaxed', hint: 'Warm days and weekends' },
];
const LABELS = ['For', 'Type', 'Style', 'Size', 'Colour'];

export function Finder() {
  const [step, setStep] = useState(0);
  const [a, setA] = useState<Answers>(START);
  const mine = PRODUCTS.filter((p) => p.gender === a.gender);
  const steps: { key: keyof Answers; q: string; kind: string; options: Option[]; skip?: Option }[] = [
    { key: 'gender', q: 'Who are you shopping for?', kind: 'photo', options: [{ value: 'women', label: 'Women', image: 'women' }, { value: 'men', label: 'Men', image: 'men' }] },
    { key: 'category', q: 'What type of footwear?', kind: 'product', options: CATEGORIES.filter((c) => mine.some((p) => p.categories.includes(c.slug))).map((c) => ({ value: c.slug, label: c.name, image: mine.find((p) => p.categories.includes(c.slug))!.variants[0].image })), skip: { value: '', label: 'Show me anything' } },
    { key: 'style', q: 'What is your preferred style?', kind: 'text', options: STYLES.filter((s) => mine.some((p) => p.style === s.value)), skip: { value: '', label: 'No preference' } },
    { key: 'size', q: 'What size do you normally wear?', kind: 'size', options: SIZE_CHART[a.gender].map((r) => ({ value: r.eu, label: String(r.eu), hint: `${r.cm} cm` })), skip: { value: 0, label: 'I am not sure' } },
    { key: 'colour', q: 'Which colour do you prefer?', kind: 'colour', options: Array.from(new Map(mine.flatMap((p) => p.variants.map((v) => [v.swatch, v.name])))).map(([value, label]) => ({ value, label, swatch: value })), skip: { value: '', label: 'Surprise me' } },
  ];
  const done = step >= steps.length;
  const s = steps[Math.min(step, steps.length - 1)];
  const results = done ? recommend(a) : [];
  const pick = (value: string | number) => { setA({ ...a, [s.key]: value }); setStep(step + 1); };
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => { if (root.current && root.current.getBoundingClientRect().top < 0) root.current.scrollIntoView({ block: 'start' }); }, [step]);
  const restart = () => { setStep(0); setA(START); };

  return (
    <div className="finder" ref={root}>
      <ol className="finder__steps" aria-label="Finder progress">
        {LABELS.map((l, i) => <li key={l} className={i < step ? 'done' : i === step ? 'now' : ''} aria-current={i === step ? 'step' : undefined}><button type="button" disabled={i >= step} onClick={() => setStep(i)}>{l}</button></li>)}
      </ol>
      {!done ? (
        <fieldset key={step} className="finder__step">
          <legend><small>Question {step + 1} of 5</small>{s.q}</legend>
          <div className={`opts opts--${s.kind}`}>
            {s.options.map((o) => (
              <button key={o.value} type="button" className="opt" onClick={() => pick(o.value)}>
                {o.image && <Img name={o.image} alt="" sizes="(max-width: 700px) 45vw, 18rem" />}
                {o.swatch && <i className={`swatch swatch--${o.swatch}`} />}
                <span><b>{o.label}</b>{o.hint && <small>{o.hint}</small>}</span>
              </button>
            ))}
          </div>
          {s.skip && <button type="button" className="textbtn" onClick={() => pick(s.skip!.value)}>{s.skip.label} <FontAwesomeIcon icon={faArrowRight} /></button>}
        </fieldset>
      ) : (
        <div className="finder__step">
          <h3 className="display display--m">{results.length ? 'Your matches' : 'No match in that size'}</h3>
          <p className="finder__lead">{results.length ? 'Ranked by how closely they fit your answers.' : 'Try another size to see more pairs.'}</p>
          <div className="finder__results">{results.map((r, i) => <ProductCard key={r.product.id} product={r.product} note={i === 0 ? 'Best match' : undefined} />)}</div>
        </div>
      )}
      {step > 0 && (
        <div className="row finder__nav">
          <button type="button" className="textbtn" onClick={() => setStep(step - 1)}><FontAwesomeIcon icon={faArrowLeft} /> Back</button>
          <button type="button" className="textbtn" onClick={restart}><FontAwesomeIcon icon={faRotateLeft} /> Start again</button>
        </div>
      )}
    </div>
  );
}
