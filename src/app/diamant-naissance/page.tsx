import type { Metadata } from 'next';
import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { prixMin, delai } from '@/config/site';

export const metadata: Metadata = {
  title: 'Diamant de la première mèche de bébé',
  description:
    'La première mèche de votre bébé devient un vrai diamant, cultivé et taillé en Suisse : un cadeau de naissance original, à offrir et à transmettre.',
  alternates: { canonical: 'https://6decarreau.com/diamant-naissance' },
  openGraph: {
    title: 'Diamant de la première mèche de bébé | 6 de carreau',
    description:
      'La première mèche de votre bébé devient un vrai diamant, cultivé et taillé en Suisse : un cadeau de naissance original, à offrir et à transmettre.',
    url: 'https://6decarreau.com/diamant-naissance',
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
    { '@type': 'ListItem', position: 2, name: 'Diamant de naissance', item: 'https://6decarreau.com/diamant-naissance' },
  ],
};

const faq = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Peut-on offrir ce diamant ?',
      acceptedAnswer: { '@type': 'Answer', text: 'Oui. Vous pouvez le commander pour un proche, et nous indiquer la personne à qui il est destiné.' },
    },
    {
      '@type': 'Question',
      name: 'Peut-on faire graver un prénom ?',
      acceptedAnswer: { '@type': 'Answer', text: 'Une courte gravure personnalisée est possible (24 caractères au maximum).' },
    },
    {
      '@type': 'Question',
      name: 'Quand sera-t-il prêt ?',
      acceptedAnswer: { '@type': 'Answer', text: 'Entre 9 et 12 mois à compter de la réception de la mèche par le laboratoire.' },
    },
  ],
};

function fmt(n: number) {
  return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n);
}

export default function DiamantNaissance() {
  return (
    <>
      <Nav />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <main className="prose-page">
        <div className="wrap">
          <h1>La plus belle des premières fois.</h1>
          <div className="rule" />

          <p>
            Une première coupe, quelques mèches gardées dans une boîte : ce petit trésor peut devenir un diamant. Cultivé et taillé en Suisse, il est un souvenir précieux, à offrir, à transmettre, un jour à porter.
          </p>

          <h2>Un cadeau de naissance qui dure toute une vie</h2>
          <p>
            On offre des peluches, des couverts, des bijoux gravés. Un diamant né de la première mèche de bébé est autre chose : un objet unique, qui garde la trace d&apos;un moment que rien ne ramènera. Il peut être offert par les parents, les grands-parents ou les parrain et marraine, pour une naissance, un baptême ou un premier anniversaire. Une courte gravure, un prénom ou une date, peut y être ajoutée (24 caractères au maximum).
          </p>

          <h2>Et si la mèche est toute fine ?</h2>
          <p>
            Une première mèche est souvent fine. Nous recommandons environ 5 g. Si votre échantillon est plus modeste, nous le complétons avec un carbone complémentaire, et nous vous le précisons toujours avant la fabrication. Dans le doute, écrivez-nous à <a href="mailto:contact@6decarreau.com">contact@6decarreau.com</a> avant de couper : nous vous conseillons.
          </p>

          <h2>Comment ça se passe</h2>
          <ol>
            <li>Vous choisissez la taille, la forme et la couleur du diamant.</li>
            <li>Vous recevez un kit de collecte, avec sa notice et sa fiche d&apos;identification.</li>
            <li>Vous nous renvoyez la mèche, protégée et assurée.</li>
            <li>Le diamant est cultivé, taillé et poli en Suisse. Vous suivez chaque étape dans votre espace personnel.</li>
            <li>Il vous est remis dans son écrin, avec son certificat 6 de carreau, contre signature.</li>
          </ol>

          <h2>Délai et tarif</h2>
          <p>
            Comptez {delai} à compter de la réception de l&apos;échantillon par le laboratoire. Les diamants commencent à {fmt(prixMin)} TTC, avec le même prix pour toutes les formes et toutes les couleurs. Acompte de 50 % à la commande, solde à la fin de la fabrication.
          </p>

          <h2>Questions fréquentes</h2>
          <details>
            <summary>Peut-on offrir ce diamant ?</summary>
            <p>Oui. Vous pouvez le commander pour un proche, et nous indiquer la personne à qui il est destiné.</p>
          </details>
          <details>
            <summary>Peut-on faire graver un prénom ?</summary>
            <p>Une courte gravure personnalisée est possible (24 caractères au maximum).</p>
          </details>
          <details>
            <summary>Quand sera-t-il prêt ?</summary>
            <p>Entre 9 et 12 mois à compter de la réception de la mèche par le laboratoire.</p>
          </details>

          <div className="cta-block">
            <Link className="btn" href="/#creer?pour=naissance">Créer ce diamant</Link>
          </div>

          <div className="int-links">
            <span>Découvrir aussi :</span>
            <a href="/diamant-de-cheveux">Diamant de cheveux</a>
            <a href="/diamant-mariage">Diamant de mariage</a>
            <a href="/diamant-de-laboratoire">Diamant de laboratoire</a>
            <a href="/prix">Tarifs</a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
