import { COUNTRY_CODES } from '@/data/config';

export const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const ADDRESS_FIELDS = ['fullName', 'email', 'phone', 'country', 'street', 'city', 'state', 'postal'] as const;
export type Address = Record<(typeof ADDRESS_FIELDS)[number], string>;

export function fieldError(name: keyof Address, value: string): string {
  const v = value.trim();
  if (v.length > 120) return 'Please keep this under 120 characters.';
  switch (name) {
    case 'email': return EMAIL.test(v) ? '' : 'Enter a valid email address.';
    case 'phone': return /^\+?[0-9 ()-]{7,20}$/.test(v) ? '' : 'Enter a phone number, 7 digits or more.';
    case 'country': return COUNTRY_CODES.includes(v) ? '' : 'Select your country.';
    case 'postal': return v === '' || /^[A-Za-z0-9 -]{2,12}$/.test(v) ? '' : 'Check the postal code.';
    case 'state': return '';
    default: return v.length >= 2 ? '' : 'This field is required.';
  }
}
