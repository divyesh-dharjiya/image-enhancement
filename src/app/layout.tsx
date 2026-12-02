import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Inter } from 'next/font/google';
import Script from 'next/script';
import { ServiceWorker } from '@/components/ServiceWorker';
import { BRAND } from '@/lib/brand';
import { SITE, SITE_URL } from '@/lib/site';
import './globals.css';

const sans = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
// Headings use the same family in its heavier weights (the same as the Android app).
const head = Inter({ subsets: ['latin'], weight: ['600', '700', '800'], variable: '--font-head', display: 'swap' });

const OG_IMAGE = {
  url: '/og-image.png',
  width: 1200,
  height: 630,
  alt: `${BRAND.name}: restore blurry photos with AI, in your browser`,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE.title,
  description: SITE.description,
  keywords: [...SITE.keywords],
  applicationName: BRAND.name,
  authors: [{ name: BRAND.name }],
  creator: BRAND.name,
  category: 'photography',
  alternates: { canonical: '/' },
  manifest: '/manifest.webmanifest',
  icons: { icon: '/icon.svg', apple: '/apple-touch-icon.png' },
  openGraph: {
    type: 'website',
    siteName: BRAND.name,
    locale: 'en_US',
    url: '/',
    title: SITE.title,
    description: SITE.description,
    images: [OG_IMAGE],
  },
  twitter: { card: 'summary_large_image', title: SITE.title, description: SITE.description, images: [OG_IMAGE.url] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
  appleWebApp: { capable: true, title: BRAND.name, statusBarStyle: 'black-translucent' },
  formatDetection: { telephone: false, email: false, address: false },
};

/** Structured data: a free web app. Describes features only; no ratings or reviews are claimed. */
const JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: BRAND.name,
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/og-image.png`,
  description: SITE.description,
  applicationCategory: 'MultimediaApplication',
  operatingSystem: 'Any (runs in a modern web browser)',
  browserRequirements: 'Requires WebGPU or WebAssembly',
  isAccessibleForFree: true,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  featureList: [
    'AI face restoration',
    '2× and 4× HD upscaling',
    'One-tap Auto fix',
    'Crop and rotate',
    'AI background blur, colour and removal',
    'Batch enhance with ZIP download',
    'Works offline; photos never leave the device',
  ],
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#0a1020',
  colorScheme: 'dark light',
};

const THEME_SCRIPT = `try{var t=localStorage.getItem('mitakshi-theme');document.documentElement.dataset.theme=t==='light'?'light':'dark'}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="dark" className={`${sans.variable} ${head.variable}`} suppressHydrationWarning>
      <body>
        {/* Sets the saved light / dark choice before the first paint (dark is the default), so the page never flashes. */}
        <Script id="theme-init" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, '\\u003c') }}
        />
        {children}
        <ServiceWorker />
      </body>
    </html>
  );
}
