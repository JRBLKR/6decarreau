import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://6decarreau.com';
  const now = new Date();

  return [
    { url: base, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/diamant-de-cheveux`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/diamant-animal-de-compagnie`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/diamant-naissance`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/diamant-mariage`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/diamant-de-laboratoire`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/prix`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/a-propos`, lastModified: now, changeFrequency: 'yearly', priority: 0.5 },
  ];
}
