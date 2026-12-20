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
  title: '6 de carreau | Un diamant unique, né de vos cheveux',
  description:
    'Diamants commémoratifs de laboratoire cultivés à partir de vos cheveux ou des poils de votre animal. Cultivés et taillés en Suisse. Certifiés, uniques, éternels.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="fr"
      className={`${fraunces.variable} ${quattrocento.variable}`}
    >
      <body>
        <RevealObserver />
        {children}
        <BuyBar />
      </body>
    </html>
  );
}
