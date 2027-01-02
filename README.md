# AVENOR — Smart Comfort.

Next.js (App Router) + TypeScript storefront. Not yet connected: payments, order storage, email service, sign-in.

## Run
    npm install
    npm run dev            # http://localhost:3000
    npm run build && npm start
    npm run typecheck && npm run lint

Deploy: push to GitHub and import into Vercel (or any Node host). Set NEXT_PUBLIC_SITE_URL to your real domain.

## Where to change things
| What | File |
|---|---|
| Products, prices, stock, colours | src/data/products.ts |
| Sizes and fit notes | src/data/sizes.ts |
| Currencies (sample rates), promo codes (`WALEED`), the 40% offer, new-arrivals date, studio details | src/data/config.ts |
| Payment provider hook | src/lib/payments/provider.ts |
| Photo mapping | scripts/images.py (run: `npm run images -- <folder with z1/ z2/> public/img`) |

## Image mapping
| Product | Product photo | On-foot photo |
|---|---|---|
| THE COURT | THE COURT Men's Sneakers 1 | THE COURT Men's Sneakers 2 |
| NOIRE | Women's Heels 1 | Women's Heels 2 |
| MILANO | Men's Loafers 1 | Men's Loafers 2 |
| SOL | Women's Sandals 1 | none: supplied photo shows a toe-loop sandal |
| EASE | Premium Slides 1 | none: supplied photo shows a dark double-strap buckle sandal |
| ONYX | Black leather loafers 1 | none: toe shape and finish differ |
| REGENT | Brown formal Oxford shoes 1 | none: no toe cap on the model's pair |
| MASON | Chelsea boots 1 | none: model wears a chunky sole |
| CLARET | Women's burgundy heels 1 | none: model's pair is patent with a different cut |

Without an on-foot photo the card shows a close-up "Detail" view. To add one: set the second file in scripts/images.py, rebuild images, then add `worn: '<id>-worn'` to the variant.

Not used (another brand's name is visible): Men's sneakers (CLAE), Running sneakers (Saucony/Puma), Women's beige sandals.

## Before going live
- Confirm you have the right to use every photo, and that the shoes are ones you actually sell. Some show small third-party marks.
- Product descriptions, prices, stock, shipping and policies are sample content. Have the policies reviewed.
- The studio address and phone number (src/data/config.ts) are made-up examples. Replace them.
- Checkout tells shoppers no payment is taken. Orders are only saved in the shopper's own browser, so you will not receive them until order storage and payment are connected.
- Social accounts do not exist yet. The newsletter does not save addresses.
- A payment provider needs server keys, hosted card fields, webhooks and order storage.
- Add rate limiting to /api/checkout. CSP allows inline scripts (needed by Next.js without nonces).
- No security audit or Core Web Vitals field measurement has been done.

## Offers and shipping
- `WALEED` gives 20% off. Bags of US$1,000 or more get 40% off automatically. The two do not stack.
- No shipping charge is added at checkout. Build delivery cost into product prices in `src/data/products.ts`.
- The top bar text is written in `src/components/Header.tsx`.

## New-arrival photos and colours
`python scripts/variants.py <folder with sheet-*.jpg> <cut folder>` separates each colour from a line-up photo (needs `rembg[cpu]` and `scipy`).
Then `npm run images -- <folder with z1/ z2/> public/img <folder with new photos> <cut folder>`.
