import type { Metadata } from 'next';
import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { prixIGI } from '@/config/site';

export const metadata: Metadata = {
  title: 'Diamant de laboratoire HPHT : un vrai diamant',
  description:
    'Un diamant de laboratoire a la même composition, la même structure et le même éclat qu\'un diamant extrait. Comprenez la méthode HPHT et nos garanties.',
  alternates: { canonical: 'https://6decarreau.com/diamant-de-laboratoire' },
  openGraph: {
    title: 'Diamant de laboratoire HPHT : un vrai diamant | 6 de carreau',
    description:
      'Un diamant de laboratoire a la même composition, la même structure et le même éclat qu\'un diamant extrait. Comprenez la méthode HPHT et nos garanties.',
    url: 'https://6decarreau.com/diamant-de-laboratoire',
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
    { '@type': 'ListItem', position: 2, name: 'Diamant de laboratoire', item: 'https://6decarreau.com/diamant-de-laboratoire' },
  ],
};

const faq = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Un diamant de laboratoire est-il un vrai diamant ?',
      acceptedAnswer: { '@type': 'Answer', text: 'Oui. Il a la même composition chimique, la même structure et les mêmes propriétés qu\'un diamant extrait.' },
    },
    {
      '@type': 'Question',
      name: 'Comment est cultivé mon diamant ?',
      acceptedAnswer: { '@type': 'Answer', text: 'Par la méthode HPHT, pour haute pression et haute température. Elle reproduit les conditions qui, dans les profondeurs de la Terre, transforment le carbone en diamant.' },
    },
    {
      '@type': 'Question',
      name: 'Quels certificats recevrai-je ?',
      acceptedAnswer: { '@type': 'Answer', text: `Un certificat 6 de carreau, et, en option, un certificat IGI (${new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(prixIGI)}).` },
    },
  ],
};

function fmt(n: number) {
  return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n);
}

export default function DiamantDeLaboratoire() {
  return (
    <>
      <Nav />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <main className="prose-page">
        <div className="wrap">
          <h1>Un vrai diamant.</h1>
          <div className="rule" />

          <p>
            Un diamant de laboratoire a la même composition chimique, la même structure et le même éclat qu&apos;un diamant extrait. Seule son origine diffère : il est cultivé par l&apos;homme, au lieu d&apos;avoir été formé sous terre.
          </p>

          <h2>Qu&apos;est-ce qu&apos;un diamant de laboratoire ?</h2>
          <p>
            Un diamant est du carbone cristallisé. Un diamant de laboratoire, aussi appelé diamant cultivé ou diamant de synthèse, est du carbone cristallisé comme les autres, mais dans un laboratoire. Il ne s&apos;agit ni d&apos;une imitation, ni d&apos;un zircon, ni d&apos;un verre : c&apos;est un diamant, avec les mêmes propriétés. Il est accompagné d&apos;un certificat qui précise son origine.
          </p>

          <h2>La méthode HPHT</h2>
          <p>
            HPHT veut dire haute pression, haute température. Cette méthode reproduit les conditions qui, dans les profondeurs de la Terre, transforment le carbone en diamant. Au laboratoire, le carbone est purifié, puis placé dans une presse. Il se réorganise, atome après atome, jusqu&apos;à former un cristal. C&apos;est le chapitre le plus long du voyage : il ne se presse pas.
          </p>

          <h2>Un diamant sur mesure, pas un produit de série</h2>
          <p>
            Votre diamant n&apos;est pas tiré d&apos;un stock : il est cultivé à partir de votre échantillon, dans un processus individualisé, que vous suivez de la réception de votre mèche jusqu&apos;à la remise de la pierre. Un diamant de laboratoire, mais un diamant fait pour vous.
          </p>

          <h2>Pourquoi cultiver un diamant à partir de cheveux ?</h2>
          <p>
            Le carbone est l&apos;élément numéro 6. Il est présent dans chaque être vivant : près de la moitié de la masse d&apos;un cheveu en est faite. Le laboratoire extrait celui de votre échantillon, le purifie, puis le fait cristalliser. Si l&apos;échantillon est modeste, un carbone complémentaire peut être ajouté, et nous vous le précisons toujours avant la fabrication. Le carreau est le diamant des cartes à jouer : notre nom tient dans cette rencontre.
          </p>

          <h2>Cultivé et taillé en Suisse</h2>
          <p>
            Votre diamant est cultivé, taillé et poli dans un laboratoire suisse spécialisé, chaque étape étant validée par le spécialiste qui en est responsable. 6 de carreau conçoit l&apos;expérience, sélectionne ses partenaires et reste votre interlocuteur unique, de la commande à la remise. Le suivi est détaillé : 25 contrôles sur 7 points d&apos;inspection, une pierre mesurée au millième de gramme et un carbone purifié à 99,99 %.
          </p>

          <h2>Certificats</h2>
          <p>
            Chaque diamant est accompagné d&apos;un certificat 6 de carreau. En option, il peut aussi être soumis à l&apos;IGI, laboratoire gemmologique indépendant de référence, qui établit un rapport détaillé de ses caractéristiques ({fmt(prixIGI)}).
          </p>

          <h2>Questions fréquentes</h2>
          <details>
            <summary>Un diamant de laboratoire est-il un vrai diamant ?</summary>
            <p>Oui. Il a la même composition chimique, la même structure et les mêmes propriétés qu&apos;un diamant extrait.</p>
          </details>
          <details>
            <summary>Comment est cultivé mon diamant ?</summary>
            <p>Par la méthode HPHT, pour haute pression et haute température. Elle reproduit les conditions qui, dans les profondeurs de la Terre, transforment le carbone en diamant.</p>
          </details>
          <details>
            <summary>Quels certificats recevrai-je ?</summary>
            <p>Un certificat 6 de carreau, et, en option, un certificat IGI ({fmt(prixIGI)}).</p>
          </details>

          <div className="cta-block">
            <Link className="btn" href="/#creer">Créer mon diamant</Link>
          </div>

          <div className="int-links">
            <span>Découvrir aussi :</span>
            <a href="/diamant-de-cheveux">Diamant de cheveux</a>
            <a href="/diamant-animal-de-compagnie">Diamant animal de compagnie</a>
            <a href="/prix">Tarifs</a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
