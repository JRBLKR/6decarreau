import type { Metadata } from 'next';
import { Fraunces, Quattrocento_Sans } from 'next/font/google';
import './globals.css';
import RevealObserver from '@/components/RevealObserver';
import BuyBar from '@/components/BuyBar';

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: 'variable',
  style: ['normal', 'italic'],
  axes: ['opsz'],
  variable: '--font-fraunces',
  display: 'swap',
});

const quattrocento = Quattrocento_Sans({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-quattrocento',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Diamant de cheveux, cultivé en Suisse | 6 de carreau',
    template: '%s | 6 de carreau',
  },
  description:
    'Un vrai diamant de laboratoire, cultivé et taillé en Suisse à partir du carbone de vos cheveux ou des poils de votre compagnon. Certificat inclus.',
  metadataBase: new URL('https://6decarreau.com'),
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    siteName: '6 de carreau',
    title: 'Diamant de cheveux, cultivé en Suisse | 6 de carreau',
    description:
      'Un vrai diamant de laboratoire, cultivé et taillé en Suisse à partir du carbone de vos cheveux ou des poils de votre compagnon. Certificat inclus.',
    images: [
      {
        url: '/brand/monogramme-carre-fond-blanc.png',
        width: 1200,
        height: 630,
        alt: '6 de carreau — diamant de cheveux, cultivé en Suisse',
      },
    ],
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: '6 de carreau',
  url: 'https://6decarreau.com',
  logo: 'https://6decarreau.com/brand/logo-horizontal-fond-clair.png',
  email: 'contact@6decarreau.com',
  sameAs: [
    'https://www.instagram.com/6decarreau',
    'https://www.facebook.com/6decarreau',
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="fr"
      className={`${fraunces.variable} ${quattrocento.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <RevealObserver />
        {children}
        <BuyBar />
      </body>
    </html>
  );
}
