import { randomBytes } from 'node:crypto';
import { NextResponse } from 'next/server';
import { DELIVERY_METHODS, PAYMENT_METHODS, PROMOS } from '@/data/config';
import { paymentProvider } from '@/lib/payments/provider';
import { sanitizeCart, totals } from '@/lib/pricing';
import { ADDRESS_FIELDS, fieldError, type Address } from '@/lib/validate';

const fail = (error: string, status = 400) => NextResponse.json({ error }, { status });

export async function POST(req: Request) {
  if (!req.headers.get('content-type')?.includes('application/json')) return fail('Unsupported request.', 415);
  const text = await req.text();
  if (text.length > 10_000) return fail('Request too large.', 413);
  let body: Record<string, unknown>;
  try { body = JSON.parse(text); } catch { return fail('Invalid request.'); }
  if (!body || typeof body !== 'object') return fail('Invalid request.');

  const lines = sanitizeCart(body.lines);
  const sent = Array.isArray(body.lines) ? body.lines : [];
  if (!lines.length || lines.length !== sent.length || lines.some((l, i) => l.qty !== sent[i]?.qty)) return fail('Your bag has changed or an item is unavailable. Please review it.', 409);

  const raw = (body.address ?? {}) as Record<string, unknown>;
  const address = {} as Address;
  for (const f of ADDRESS_FIELDS) {
    const v = typeof raw[f] === 'string' ? (raw[f] as string).trim() : '';
    if (fieldError(f, v)) return fail(`Check the ${f} field.`);
    address[f] = v;
  }
  const method = DELIVERY_METHODS.find((m) => m.id === body.delivery);
  if (!method) return fail('Choose a delivery method.');
  const payment = PAYMENT_METHODS.find((m) => m === body.payment);
  if (!payment) return fail('Choose a payment method.');
  const promo = typeof body.promo === 'string' && Object.hasOwn(PROMOS, body.promo) ? body.promo : '';

  // Totals are always recalculated here; nothing money-related is read from the browser.
  const t = totals(lines, promo, method.id);
  const orderId = `AV-${randomBytes(4).toString('hex').toUpperCase()}`;
  await paymentProvider.createPayment({ orderId, amountUsdCents: t.total, method: payment });
  return NextResponse.json({ orderId, lines, address, delivery: method.id, payment, totals: t }, { headers: { 'Cache-Control': 'no-store' } });
}
