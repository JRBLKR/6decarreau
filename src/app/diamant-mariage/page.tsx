import type { Metadata } from 'next';
import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { prixMin, delai } from '@/config/site';

export const metadata: Metadata = {
  title: 'Diamant de mariage né de vos cheveux',
  description:
    'Une mèche de chacun, réunies dans la même pierre : un diamant de mariage ou de fiançailles unique, cultivé et taillé en Suisse. Certificat inclus.',
  alternates: { canonical: 'https://6decarreau.com/diamant-mariage' },
  openGraph: {
    title: 'Diamant de mariage né de vos cheveux | 6 de carreau',
    description:
      'Une mèche de chacun, réunies dans la même pierre : un diamant de mariage ou de fiançailles unique, cultivé et taillé en Suisse. Certificat inclus.',
    url: 'https://6decarreau.com/diamant-mariage',
    type: 'website',
    locale: 'fr_FR',
    siteName: '6 de carreau',
  },
};

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Accueil', item: 'https://6decarreau.com' },
    { '@type': 'ListItem', position: 2, name: 'Diamant de mariage', item: 'https://6decarreau.com/diamant-mariage' },
  ],
};

const faq = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Faut-il être marié pour commander ?',
      acceptedAnswer: { '@type': 'Answer', text: 'Non. Un diamant peut célébrer des fiançailles, un mariage, un anniversaire, ou simplement votre histoire.' },
    },
    {
      '@type': 'Question',
      name: 'Peut-on offrir ce diamant ?',
      acceptedAnswer: { '@type': 'Answer', text: 'Oui, à la personne de votre choix.' },
    },
    {
      '@type': 'Question',
      name: 'Quel est le délai ?',
      acceptedAnswer: { '@type': 'Answer', text: 'Entre 9 et 12 mois à compter de la réception des échantillons. Un délai plus court est parfois possible : écrivez-nous.' },
    },
  ],
};

function fmt(n: number) {
  return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n);
}

export default function DiamantMariage() {
  return (
    <>
      <Nav />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <main className="prose-page">
        <div className="wrap">
          <h1>Deux histoires, un seul diamant.</h1>
          <div className="rule" />

          <p>
            Une mèche de chacun, réunies dans la même pierre : le symbole de votre union, à garder toute une vie. Pour un mariage, des fiançailles ou un anniversaire de mariage, un diamant cultivé et taillé en Suisse, qui ne ressemble à aucun autre.
          </p>

          <h2>Un symbole que l&apos;on ne trouve pas en boutique</h2>
          <p>
            Une alliance se grave, un diamant se choisit. Ici, le diamant est né de vous deux : de vos mèches, de votre histoire. Vous en choisissez la taille, la forme (brillant, ovale, poire, coussin, coeur et cinq autres) et la couleur. Vous pouvez y faire ajouter une courte gravure, vos initiales ou une date (24 caractères au maximum).
          </p>

          <h2>Pour quelles occasions ?</h2>
          <p>
            Pour des fiançailles ou un mariage, pour un anniversaire de mariage, ou comme cadeau à un couple. Le diamant vous est remis dans son écrin, avec son certificat 6 de carreau, prêt à être serti, offert, transmis.
          </p>

          <h2>Comment ça se passe</h2>
          <ol>
            <li>Vous choisissez ensemble la taille, la forme et la couleur.</li>
            <li>Chacun coupe une mèche, avec les instructions du kit de collecte.</li>
            <li>Vous nous renvoyez les mèches, protégées et assurées.</li>
            <li>Le diamant est cultivé, taillé et poli en Suisse. Vous suivez chaque étape dans votre espace personnel.</li>
            <li>Il vous est remis, avec son certificat 6 de carreau, contre signature.</li>
          </ol>

          <h2>Délai et tarif</h2>
          <p>
            Comptez {delai} à compter de la réception des échantillons. Les diamants commencent à {fmt(prixMin)} TTC, avec le même prix pour toutes les formes et toutes les couleurs. Acompte de 50 % à la commande, solde à la fin de la fabrication. Attention aux dates : si le diamant doit être prêt pour une occasion précise, commandez au moins 12 mois à l&apos;avance.
          </p>

          <h2>Questions fréquentes</h2>
          <details>
            <summary>Faut-il être marié pour commander ?</summary>
            <p>Non. Un diamant peut célébrer des fiançailles, un mariage, un anniversaire, ou simplement votre histoire.</p>
          </details>
          <details>
            <summary>Peut-on offrir ce diamant ?</summary>
            <p>Oui, à la personne de votre choix.</p>
          </details>
          <details>
            <summary>Quel est le délai ?</summary>
            <p>Entre 9 et 12 mois à compter de la réception des échantillons. Un délai plus court est parfois possible : écrivez-nous.</p>
          </details>

          <div className="cta-block">
            <Link className="btn" href="/#creer?pour=mariage">Créer ce diamant</Link>
          </div>

          <div className="int-links">
            <span>Découvrir aussi :</span>
            <a href="/diamant-de-cheveux">Diamant de cheveux</a>
            <a href="/diamant-naissance">Diamant de naissance</a>
            <a href="/diamant-de-laboratoire">Diamant de laboratoire</a>
            <a href="/prix">Tarifs</a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
