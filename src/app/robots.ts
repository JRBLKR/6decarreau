import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin/', '/commande/', '/suivi/', '/espace/'],
      },
    ],
    sitemap: 'https://6decarreau.com/sitemap.xml',
  };
}
