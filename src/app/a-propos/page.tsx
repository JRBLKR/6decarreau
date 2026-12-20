import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'À propos : le fondateur de 6 de carreau',
  description:
    'Rencontrez Jean-René Bollecker, fondateur de 6 de carreau, marque française de diamants nés de vos cheveux, pour célébrer les moments qui comptent.',
  alternates: { canonical: 'https://6decarreau.com/a-propos' },
  openGraph: {
    title: 'À propos : le fondateur de 6 de carreau',
    description:
      'Rencontrez Jean-René Bollecker, fondateur de 6 de carreau, marque française de diamants nés de vos cheveux, pour célébrer les moments qui comptent.',
    url: 'https://6decarreau.com/a-propos',
    type: 'profile',
    locale: 'fr_FR',
    siteName: '6 de carreau',
  },
};

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Accueil', item: 'https://6decarreau.com' },
    { '@type': 'ListItem', position: 2, name: 'À propos', item: 'https://6decarreau.com/a-propos' },
  ],
};

const aboutPage = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: 'À propos — 6 de carreau',
  url: 'https://6decarreau.com/a-propos',
  mainEntity: {
    '@type': 'Person',
    name: 'Jean-René Bollecker',
    jobTitle: 'Fondateur et Président',
    worksFor: { '@type': 'Organization', name: '6 de carreau' },
    alumniOf: { '@type': 'EducationalOrganization', name: 'EDHEC Business School' },
    image: 'https://6decarreau.com/img/fondateur.jpg',
  },
};

export default function APropos() {
  return (
    <>
      <Nav />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPage) }} />
      <main className="prose-page">
        <div className="wrap">
          <h1>Derrière 6 de carreau.</h1>
          <div className="rule" />

          <p>
            6 de carreau est une marque française qui transforme des cheveux, ou les poils d&apos;un compagnon, en un vrai diamant de laboratoire, cultivé et taillé en Suisse. Nous célébrons les moments qui comptent : un mariage, une naissance, un compagnon à vos côtés.
          </p>

          <div className="about-layout">
            <div className="about-portrait">
              <figure>
                <Image
                  src="/img/fondateur.jpg"
                  alt="Jean-René Bollecker, fondateur de 6 de carreau"
                  width={1000}
                  height={1250}
                  style={{ width: '100%', height: 'auto' }}
                  priority
                />
                <figcaption className="about-caption">
                  <strong>Jean-René Bollecker</strong>
                  Fondateur et Président
                </figcaption>
              </figure>
            </div>

            <div>
              <h2>Rencontrez le fondateur</h2>
              <p>
                Je m&apos;appelle Jean-René Bollecker. Diplômé d&apos;EDHEC, j&apos;ai fait carrière dans la vente et mené plusieurs projets en parallèle. J&apos;ai toujours été passionné par le luxe et la haute joaillerie.
              </p>
              <p>
                Marié et père de trois enfants, j&apos;ai vécu ces moments qui donnent envie de garder une trace pour toujours. C&apos;est de cette expérience qu&apos;est née l&apos;idée de 6 de carreau.
              </p>
              <p>
                Mon rôle : concevoir l&apos;expérience, choisir les bons partenaires et rester votre interlocuteur, de la commande à la remise de votre diamant.
              </p>
              <p>Jean-René Bollecker, fondateur de 6 de carreau.</p>

              <h2>Pourquoi « 6 de carreau »</h2>
              <p>
                Le carbone est l&apos;élément numéro 6. Il est présent dans chaque être vivant, et c&apos;est lui qui, cristallisé, forme le diamant. Le carreau est le diamant des cartes à jouer. Notre nom tient dans cette rencontre.
              </p>

              <h2>Notre manière de faire</h2>
              <p>
                Votre mèche voyage jusqu&apos;à un laboratoire suisse spécialisé dans la croissance de diamants. Votre diamant y est cultivé, taillé et poli, chaque étape étant validée par le spécialiste qui en est responsable. Vous suivez chaque étape dans votre espace personnel, de la réception de votre échantillon à la remise de la pierre.
              </p>
            </div>
          </div>

          <div className="cta-block">
            <Link className="btn" href="/#creer">Créer mon diamant</Link>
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
