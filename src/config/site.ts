import pricingRaw from './pricing.json';

type PricingData = {
  sizes: { carat: number; priceEur: number }[];
  cardMaxEur: number;
};

const pricing = pricingRaw as PricingData;

const prices = pricing.sizes.map((s) => s.priceEur);

export const prixMin = Math.min(...prices);
export const prixMax = Math.max(...prices);
export const prixIGI = 300;
export const acompte = 50; // %
export const delai = 'entre 9 et 12 mois';
export const emailContact = 'contact@6decarreau.com';
export const whatsapp = 'https://wa.me/33630726096';
export const instagram = 'https://www.instagram.com/6decarreau';
export const facebook = 'https://www.facebook.com/6decarreau';
export const cardMaxEur = pricing.cardMaxEur;
