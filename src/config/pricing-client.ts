import pricingRaw from './pricing.json';

export type ColorEntry = {
  id: string;
  label: string;
  swatch: string;
  priceImpact: number;
};

export type SizeEntry = {
  carat: number;
  diameterMm: number;
  priceEur: number;
  orderableOnline: boolean;
};

// Sanitised: strip all _lonitePublicByColor fields
// Colors reordered to match the UI order in the maquette:
// Incolore, Rose, Bleu, Ambre, Vert, Rouge, Noir
const UI_COLOR_ORDER = ['incolore', 'rose', 'bleu', 'ambre', 'vert', 'rouge', 'noir'];

type RawColor = {
  id: string;
  label: string;
  swatch: string;
  priceImpact: number;
};

type RawSize = {
  carat: number;
  diameterMm: number;
  priceEur: number;
  orderableOnline: boolean;
  [key: string]: unknown;
};

type RawPricing = {
  colors: RawColor[];
  sizes: RawSize[];
  cardMaxEur: number;
};

const raw = pricingRaw as RawPricing;

export const colors: ColorEntry[] = UI_COLOR_ORDER
  .map((id) => raw.colors.find((c) => c.id === id))
  .filter((c): c is RawColor => c !== undefined);

export const sizes: SizeEntry[] = raw.sizes.map(({ carat, diameterMm, priceEur, orderableOnline }) => ({
  carat,
  diameterMm,
  priceEur,
  orderableOnline,
}));

export const cardMaxEur: number = raw.cardMaxEur;
