import type { Metadata } from 'next';
import { Fraunces, Manrope } from 'next/font/google';
import './globals.css';
import SmoothScroll from '@/components/SmoothScroll';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Cursor from '@/components/Cursor';
import MobileBar from '@/components/MobileBar';
import { organizationSchema } from '@/lib/schema';

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  axes: ['opsz'],
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const SITE_URL = 'https://capripizza.ae';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Capri Pizza — Italian Soul, Reimagined | Italian Restaurant UAE',
    template: '%s · Capri Pizza',
  },
  description:
    'Capri Pizza — handmade Italian pizza and pasta crafted with passion across the UAE. Discover Neapolitan-style pizza in Abu Dhabi, Khalifa City, Sharjah and Ajman.',
  keywords: [
    'Italian restaurant UAE',
    'Pizza restaurant Abu Dhabi',
    'Italian restaurant Abu Dhabi',
    'Pizza Khalifa City',
    'Italian restaurant Sharjah',
    'Italian restaurant Ajman',
    'Italian pizza UAE',
    'Capri Pizza',
  ],
  authors: [{ name: 'Capri Pizza' }],
  openGraph: {
    type: 'website',
    locale: 'en_AE',
    url: SITE_URL,
    siteName: 'Capri Pizza',
    title: 'Capri Pizza — A Taste of Italy, Crafted for the Moment',
    description:
      'Handmade with passion. Inspired by Italy. Made to be remembered. Italian pizza & pasta across the UAE.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Capri Pizza — A Taste of Italy, Crafted for the Moment',
    description:
      'Handmade with passion. Inspired by Italy. Made to be remembered.',
  },
  robots: { index: true, follow: true },
  alternates: { canonical: SITE_URL },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fraunces.variable} ${manrope.variable}`}>
      <body className="grain">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-none focus:bg-charcoal focus:px-4 focus:py-2 focus:text-ivory"
        >
          Skip to content
        </a>
        <SmoothScroll>
          <Cursor />
          <Navbar />
          <main id="main" className="pb-14 lg:pb-0">
            {children}
          </main>
          <Footer />
          <MobileBar />
        </SmoothScroll>
      </body>
    </html>
  );
}
