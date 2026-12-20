import type { Metadata } from 'next';
import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { prixMin, prixIGI, delai } from '@/config/site';

export const metadata: Metadata = {
  title: 'Diamant à partir de cheveux, né en Suisse',
  description:
    'Transformez vos cheveux en diamant : le carbone de votre mèche devient un vrai diamant de laboratoire, cultivé et taillé en Suisse. Découvrez le parcours.',
  alternates: { canonical: 'https://6decarreau.com/diamant-de-cheveux' },
  openGraph: {
    title: 'Diamant à partir de cheveux, né en Suisse | 6 de carreau',
    description:
      'Transformez vos cheveux en diamant : le carbone de votre mèche devient un vrai diamant de laboratoire, cultivé et taillé en Suisse. Découvrez le parcours.',
    url: 'https://6decarreau.com/diamant-de-cheveux',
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
    { '@type': 'ListItem', position: 2, name: 'Diamant à partir de cheveux', item: 'https://6decarreau.com/diamant-de-cheveux' },
  ],
};

const faq = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Un diamant de cheveux est-il un vrai diamant ?',
      acceptedAnswer: { '@type': 'Answer', text: 'Oui. Un diamant de laboratoire a la même composition chimique, la même structure et le même éclat qu\'un diamant extrait. Il est accompagné d\'un certificat.' },
    },
    {
      '@type': 'Question',
      name: 'Combien de temps faut-il ?',
      acceptedAnswer: { '@type': 'Answer', text: 'Entre 9 et 12 mois à compter de la réception de votre échantillon par le laboratoire. Un délai plus court est parfois possible.' },
    },
    {
      '@type': 'Question',
      name: 'Où est fabriqué mon diamant ?',
      acceptedAnswer: { '@type': 'Answer', text: 'Il est cultivé, taillé et poli dans un laboratoire suisse spécialisé, sélectionné par 6 de carreau, qui reste votre interlocuteur unique de la commande à la remise.' },
    },
  ],
};

function fmt(n: number) {
  return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n);
}

export default function DiamantDeCheveux() {
  return (
    <>
      <Nav />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <main className="prose-page">
        <div className="wrap">
          <h1>Un diamant né de vos cheveux.</h1>
          <div className="rule" />

          <p>
            Quelques cheveux suffisent pour commencer. Leur carbone devient un vrai diamant, cultivé et taillé en Suisse, que vous choisissez en taille, en forme et en couleur. Un diamant commémoratif, souvenir précieux d&apos;un moment qui compte, à porter, offrir ou transmettre.
          </p>

          <h2>Comment des cheveux deviennent un diamant</h2>
          <p>
            Un diamant est du carbone cristallisé, et près de la moitié de la masse d&apos;un cheveu est du carbone. Votre mèche voyage jusqu&apos;à un laboratoire suisse, spécialiste de la croissance de diamants. Elle y passe par le feu : il n&apos;en reste que le carbone, que l&apos;on purifie pendant plus de 80 heures. Sous une chaleur et une pression proches de celles des profondeurs de la Terre (la méthode HPHT, pour haute pression et haute température), il se réorganise, atome après atome, en cristal. Le diamant est ensuite taillé, poli et contrôlé.
          </p>
          <p>
            <Link href="/#voyage">Découvrir les sept étapes du voyage</Link>.
          </p>

          <h2>Quelle quantité de cheveux faut-il ?</h2>
          <p>
            Environ 5 g de cheveux. À la commande, un kit de collecte vous est envoyé : il vous explique comment procéder et vous permet de nous confier votre mèche en toute sécurité, avec sa fiche d&apos;identification. Si votre échantillon est plus modeste, par exemple une première mèche de bébé, écrivez-nous à <a href="mailto:contact@6decarreau.com">contact@6decarreau.com</a> : nous trouverons la meilleure solution.
          </p>

          <h2>Le carbone de vos cheveux, en toute transparence</h2>
          <p>
            Votre diamant est cultivé à partir du carbone extrait de votre échantillon. Si la quantité est insuffisante, un carbone complémentaire peut être ajouté, et nous vous le précisons toujours avant la fabrication. Aucun test ne permet aujourd&apos;hui de rattacher une pierre à une personne. C&apos;est pourquoi nous vous offrons un suivi détaillé, de la réception de votre mèche à la remise de la pierre : 25 contrôles sur 7 points d&apos;inspection, un carbone purifié à 99,99 % et un espace personnel où suivre chaque étape.
          </p>

          <h2>Un diamant à votre image</h2>
          <p>
            Choisissez sa taille, de 0,25 à 3 carats (de 4,0 à 9,2 mm en brillant rond), parmi neuf formes de taille : brillant, émeraude, radiant, Asscher, princess, coeur, ovale, poire et coussin. Choisissez sa couleur parmi sept teintes : incolore, rose, bleu, ambre, vert, rouge et noir. Toutes les formes et toutes les couleurs sont au même prix. Le certificat 6 de carreau est inclus, et un certificat IGI est proposé en option ({fmt(prixIGI)}).
          </p>

          <h2>Délai et tarif</h2>
          <p>
            Comptez {delai} à compter de la réception de votre échantillon par le laboratoire. Les diamants commencent à {fmt(prixMin)} TTC. Vous réglez 50 % à la commande et 50 % à la fin de la fabrication, avant l&apos;envoi de la pierre.
          </p>
          <p>
            <a href="/prix">Voir tous les tarifs</a>.
          </p>

          <h2>Questions fréquentes</h2>
          <details>
            <summary>Un diamant de cheveux est-il un vrai diamant ?</summary>
            <p>Oui. Un diamant de laboratoire a la même composition chimique, la même structure et le même éclat qu&apos;un diamant extrait. Il est accompagné d&apos;un certificat.</p>
          </details>
          <details>
            <summary>Combien de temps faut-il ?</summary>
            <p>Entre 9 et 12 mois à compter de la réception de votre échantillon par le laboratoire. Un délai plus court est parfois possible : écrivez-nous.</p>
          </details>
          <details>
            <summary>Où est fabriqué mon diamant ?</summary>
            <p>Il est cultivé, taillé et poli dans un laboratoire suisse spécialisé, sélectionné par 6 de carreau, qui reste votre interlocuteur unique de la commande à la remise.</p>
          </details>

          <div className="cta-block">
            <Link className="btn" href="/#creer">Créer mon diamant</Link>
          </div>

          <div className="int-links">
            <span>Découvrir aussi :</span>
            <a href="/diamant-animal-de-compagnie">Diamant animal de compagnie</a>
            <a href="/diamant-naissance">Diamant de naissance</a>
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
