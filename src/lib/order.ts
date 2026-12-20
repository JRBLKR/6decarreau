import pricingRaw from '@/config/pricing.json';

type SizeServer = {
  carat: number;
  diameterMm: number;
  priceEur: number;
  orderableOnline: boolean;
};

type PricingServer = {
  sizes: SizeServer[];
  colors: { id: string; label: string }[];
  cardMaxEur: number;
};

const pricing = pricingRaw as PricingServer;

export const SIZES = pricing.sizes;
export const COLORS = pricing.colors;
export const CARD_MAX_EUR = pricing.cardMaxEur;
export const PRIX_IGI = 300;

export function calcTotal(tailleIndex: number, igi: boolean): number | null {
  const sz = SIZES[tailleIndex];
  if (!sz?.orderableOnline) return null;
  return sz.priceEur + (igi ? PRIX_IGI : 0);
}

export function fmtEur(n: number): string {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(n);
}

export function moyenPaiement(acompte: number): string {
  return acompte <= CARD_MAX_EUR ? 'carte ou virement' : 'virement seul';
}

const CHARSET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export function generateOrderId(): string {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  const rnd = Array.from(
    { length: 6 },
    () => CHARSET[Math.floor(Math.random() * CHARSET.length)]
  ).join('');
  return `6DC-${yyyy}${mm}${dd}-${rnd}`;
}
