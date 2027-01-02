import type { Metadata, Viewport } from 'next';
import '@fortawesome/fontawesome-svg-core/styles.css';
import { config } from '@fortawesome/fontawesome-svg-core';
import '@fontsource/phudu/600.css';
import '@fontsource/phudu/800.css';
import '@fontsource/poppins/400.css';
import '@fontsource/poppins/500.css';
import '@fontsource/poppins/600.css';
import '@/styles/globals.css';
import '@/styles/layout.css';
import '@/styles/product.css';
import '@/styles/home.css';
import '@/styles/pages.css';
import '@/styles/fx.css';
import { SITE_URL, STORE } from '@/data/config';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Motion } from '@/components/Motion';
import { Overlays } from '@/components/Overlays';
import { JsonLd } from '@/components/Page';
import { StoreProvider } from '@/components/Store';
config.autoAddCss = false;

export const metadata: Metadata = { metadataBase: new URL(SITE_URL), title: { default: 'AVENOR — Smart Comfort. Modern Footwear for Men and Women', template: '%s | AVENOR' }, description: 'Contemporary sneakers, loafers, heels, sandals, boots and slides for men and women, with international sizing and shipping.' };
export const viewport: Viewport = { themeColor: '#f5f2ea' };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <StoreProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <Overlays />
          <Motion />
        </StoreProvider>
        <JsonLd data={[
          { '@context': 'https://schema.org', '@type': 'Organization', name: STORE.name, url: SITE_URL, slogan: STORE.tagline },
          { '@context': 'https://schema.org', '@type': 'WebSite', name: STORE.name, url: SITE_URL, potentialAction: { '@type': 'SearchAction', target: `${SITE_URL}/shop?q={search_term_string}`, 'query-input': 'required name=search_term_string' } },
        ]} />
      </body>
    </html>
  );
}
