import { DELIVERY_METHODS } from '@/data/config';
import { Crumbs, JsonLd, PageHead } from '@/components/Page';
import { meta } from '@/lib/meta';
export const metadata = meta('Shipping and Returns', 'AVENOR delivery options, estimates and returns information.', '/shipping-returns');
const FAQ = [
  ['Do you ship internationally?', 'Yes. Standard, express and priority international options are shown at checkout.'],
  ['When is standard shipping free?', 'Standard shipping is free on orders of US$250 or more after discounts.'],
  ['How do returns work?', 'Unworn pairs in original packaging may be returned within 30 days of delivery.'],
  ['Which size should I order?', 'Use the size guide on any product to compare EU, UK, US and foot length in centimetres.'],
];
export default function Page() {
  return (
    <>
      <Crumbs trail={[['Shipping and Returns', '/shipping-returns']]} />
      <PageHead eyebrow="Client care" title="Shipping and" mark="returns." />
      <div className="wrap section prose">
        <table className="table"><thead><tr><th>Method</th><th>Estimate</th><th>Price (USD)</th></tr></thead><tbody>{DELIVERY_METHODS.map((m) => <tr key={m.id}><th scope="row">{m.label}</th><td>{m.eta}</td><td>${m.price / 100}</td></tr>)}</tbody></table>
        <h2>Questions</h2>
        <div className="accordion">{FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
      </div>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })) }} />
    </>
  );
}
