import { Checkout } from '@/components/Checkout';
import { meta } from '@/lib/meta';
export const metadata = { ...meta('Checkout', 'Complete your AVENOR order details.', '/checkout'), robots: { index: false } };
export default function Page() { return <Checkout />; }
