export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://avenor.example';

export const STORE = {
  name: 'AVENOR', tagline: 'Smart Comfort.',
  studio: ['AVENOR Studio', '100 Example Avenue', 'New York, NY 10001', 'United States'],
  phone: '+1 (202) 555-0147',
};

/** Sample conversion rates from USD. Demo values, not live financial rates. */
export const CURRENCIES = {
  USD: { rate: 1, locale: 'en-US' }, GBP: { rate: 0.79, locale: 'en-GB' }, EUR: { rate: 0.92, locale: 'de-DE' },
  CAD: { rate: 1.37, locale: 'en-CA' }, AUD: { rate: 1.52, locale: 'en-AU' },
} as const;
export type Currency = keyof typeof CURRENCIES;

/** All amounts in US cents. Demo values. */
export const FREE_SHIPPING_THRESHOLD = 25000;
export const DELIVERY_METHODS = [
  { id: 'standard', label: 'Standard International', eta: '6 to 10 business days', price: 1500, freeOverThreshold: true },
  { id: 'express', label: 'Express International', eta: '3 to 5 business days', price: 3200, freeOverThreshold: false },
  { id: 'priority', label: 'Priority Courier', eta: '1 to 3 business days', price: 5500, freeOverThreshold: false },
] as const;
export type DeliveryId = (typeof DELIVERY_METHODS)[number]['id'];

export const PROMOS: Record<string, number> = { SMART10: 0.1 };

export const PAYMENT_METHODS = ['Visa', 'Mastercard', 'American Express', 'PayPal', 'Apple Pay', 'Google Pay'] as const;

export const COUNTRY_CODES = 'AF AL DZ AD AO AG AR AM AU AT AZ BS BH BD BB BY BE BZ BJ BT BO BA BW BR BN BG BF BI CV KH CM CA CF TD CL CN CO KM CG CD CR CI HR CU CY CZ DK DJ DM DO EC EG SV GQ ER EE SZ ET FJ FI FR GA GM GE DE GH GR GD GT GN GW GY HT HN HK HU IS IN ID IR IQ IE IL IT JM JP JO KZ KE KI KW KG LA LV LB LS LR LY LI LT LU MO MG MW MY MV ML MT MH MR MU MX FM MD MC MN ME MA MZ MM NA NR NP NL NZ NI NE NG MK NO OM PK PW PS PA PG PY PE PH PL PT QA RO RU RW KN LC VC WS SM ST SA SN RS SC SL SG SK SI SB SO ZA KR SS ES LK SD SR SE CH SY TW TJ TZ TH TL TG TO TT TN TR TM TV UG UA AE GB US UY UZ VU VA VE VN YE ZM ZW'.split(' ');
