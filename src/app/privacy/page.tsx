import { LegalPage, type Section } from '@/components/Legal';
import { meta } from '@/lib/meta';
export const metadata = meta('Privacy Policy', 'How AVENOR handles information when you browse and check out.', '/privacy');

const SECTIONS: Section[] = [
  { id: 'collect', title: 'What we collect', body: ['We ask for your name, email, phone number and delivery address only when you use checkout.', 'No account or password is needed to browse.'] },
  { id: 'use', title: 'How we use it', body: ['Checkout details are sent to our server to check your bag, totals and address. They are not stored in a database.', 'Online payment is not yet available, so we never ask for card numbers or security codes.'] },
  { id: 'device', title: 'Stored on your device', body: ['Your bag, wishlist, recently viewed pairs, recent searches, size and currency preferences, promo code and order references are kept in your browser storage.', 'You can remove order history from the Account page, or remove everything by clearing this site’s data in your browser.'] },
  { id: 'cookies', title: 'Cookies and tracking', body: ['This site includes no advertising or analytics scripts.'] },
  { id: 'sharing', title: 'Sharing', body: ['We do not sell your information. Our hosting provider processes requests in order to deliver the site and may keep technical logs.'] },
  { id: 'rights', title: 'Your choices', body: ['You may ask what information we hold about you and ask for it to be corrected or deleted by contacting the studio.'] },
  { id: 'changes', title: 'Changes to this policy', body: ['When this policy changes, the date at the top of the page changes with it.'] },
];

export default function Page() {
  return <LegalPage name="Privacy Policy" path="/privacy" title="Privacy" mark="policy." intro="What we ask for, why, and where it stays." sections={SECTIONS} />;
}
