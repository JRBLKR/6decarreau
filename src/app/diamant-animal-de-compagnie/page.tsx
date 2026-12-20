import type { Metadata } from 'next';
import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { prixMin, delai } from '@/config/site';

export const metadata: Metadata = {
  title: 'Diamant avec les poils de votre animal',
  description:
    'Quelques poils de votre chien, chat ou cheval deviennent un vrai diamant, cultivé et taillé en Suisse. Un souvenir de tendresse, toujours près de vous.',
  alternates: { canonical: 'https://6decarreau.com/diamant-animal-de-compagnie' },
  openGraph: {
    title: 'Diamant avec les poils de votre animal | 6 de carreau',
    description:
      'Quelques poils de votre chien, chat ou cheval deviennent un vrai diamant, cultivé et taillé en Suisse. Un souvenir de tendresse, toujours près de vous.',
    url: 'https://6decarreau.com/diamant-animal-de-compagnie',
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
    { '@type': 'ListItem', position: 2, name: 'Diamant animal de compagnie', item: 'https://6decarreau.com/diamant-animal-de-compagnie' },
  ],
};

const faq = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Quels animaux sont acceptés ?',
      acceptedAnswer: { '@type': 'Answer', text: 'Les poils de n\'importe quel animal : chien, chat, cheval, cochon d\'Inde, lapin et bien d\'autres.' },
    },
    {
      '@type': 'Question',
      name: 'Quelle quantité de poils faut-il ?',
      acceptedAnswer: { '@type': 'Answer', text: 'Nous recommandons environ 5 g. Si la quantité est insuffisante, nous la complétons avec un carbone complémentaire, et nous vous le précisons avant la fabrication.' },
    },
    {
      '@type': 'Question',
      name: 'Mon compagnon doit-il être décédé ?',
      acceptedAnswer: { '@type': 'Answer', text: 'Non, au contraire : le diamant se fait à partir de poils recueillis au brossage, vous pouvez le commander quand vous le souhaitez.' },
    },
    {
      '@type': 'Question',
      name: 'Le diamant contient-il exactement le carbone des poils de mon animal ?',
      acceptedAnswer: { '@type': 'Answer', text: 'Il est cultivé à partir du carbone extrait de votre échantillon. Si la quantité est insuffisante, un carbone complémentaire peut être ajouté, et nous vous le précisons avant la fabrication.' },
    },
  ],
};

function fmt(n: number) {
  return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n);
}

export default function DiamantAnimal() {
  return (
    <>
      <Nav />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <main className="prose-page">
        <div className="wrap">
          <h1>Le lien avec votre compagnon, devenu pierre.</h1>
          <div className="rule" />

          <p>
            Chien, chat, cheval, cochon d&apos;Inde, lapin : votre compagnon fait partie de la famille. Quelques poils recueillis au brossage suffisent pour commencer, un geste de tendresse, sans aucun prélèvement douloureux. Leur carbone devient un vrai diamant, cultivé et taillé en Suisse, que vous garderez toujours près de vous.
          </p>

          <h2>Célébrer le lien qui vous unit</h2>
          <p>
            Un diamant pour fêter des années ensemble, une complicité, un animal qui a changé votre quotidien. Vous en choisissez la taille, la forme et la couleur. Une teinte ambre pour un chat roux, un bleu profond, un diamant incolore pour la douceur d&apos;un pelage clair : à vous de choisir.
          </p>

          <h2>Comment recueillir les poils</h2>
          <p>
            À la commande, un kit de collecte vous est envoyé. Sa notice vous guide pas à pas. Nous recommandons environ 5 g de poils : il suffit de conserver ce qui reste sur la brosse, au fil de quelques semaines. Si la quantité est insuffisante, nous la complétons avec un carbone complémentaire, et nous vous le précisons toujours avant la fabrication. Vous nous renvoyez ensuite l&apos;échantillon, protégé, avec sa fiche d&apos;identification.
          </p>

          <h2>Du poil au diamant</h2>
          <p>
            Votre échantillon voyage jusqu&apos;à un laboratoire suisse, spécialiste de la croissance de diamants. Le carbone en est extrait puis purifié, avant de cristalliser sous une chaleur et une pression proches de celles des profondeurs de la Terre. Le diamant est taillé, poli, contrôlé, puis vous est remis dans son écrin avec son certificat. À chaque étape, vous suivez l&apos;avancée dans votre espace personnel.
          </p>

          <h2>Délai et tarif</h2>
          <p>
            Comptez {delai} à compter de la réception de votre échantillon. Les diamants commencent à {fmt(prixMin)} TTC, avec le même prix pour toutes les formes et toutes les couleurs. Acompte de 50 % à la commande, solde à la fin de la fabrication.
          </p>

          <h2>Questions fréquentes</h2>
          <details>
            <summary>Quels animaux sont acceptés ?</summary>
            <p>Les poils de n&apos;importe quel animal : chien, chat, cheval, cochon d&apos;Inde, lapin et bien d&apos;autres.</p>
          </details>
          <details>
            <summary>Quelle quantité de poils faut-il ?</summary>
            <p>Nous recommandons environ 5 g. Si la quantité est insuffisante, nous la complétons avec un carbone complémentaire, et nous vous le précisons avant la fabrication.</p>
          </details>
          <details>
            <summary>Mon compagnon doit-il être décédé ?</summary>
            <p>Non, au contraire : le diamant se fait à partir de poils recueillis au brossage, vous pouvez le commander quand vous le souhaitez.</p>
          </details>
          <details>
            <summary>Le diamant contient-il exactement le carbone des poils de mon animal ?</summary>
            <p>Il est cultivé à partir du carbone extrait de votre échantillon. Si la quantité est insuffisante, un carbone complémentaire peut être ajouté, et nous vous le précisons avant la fabrication.</p>
          </details>

          <div className="cta-block">
            <Link className="btn" href="/#creer?pour=animal">Créer ce diamant</Link>
          </div>

          <div className="int-links">
            <span>Découvrir aussi :</span>
            <a href="/diamant-de-cheveux">Diamant de cheveux</a>
            <a href="/diamant-de-laboratoire">Diamant de laboratoire</a>
            <a href="/prix">Tarifs</a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
