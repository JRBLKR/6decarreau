import type { Metadata } from 'next';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Mentions légales',
  robots: { index: false, follow: false },
};

export default function MentionsLegales() {
  return (
    <>
      <Nav />
      <main className="legal-page">
        <div className="wrap">
          <h1>Mentions légales</h1>
          <div className="rule" />

          <div className="legal-art">
            <p>
              <strong>Éditeur du site</strong> : 6 DE CARREAU, société par actions simplifiée unipersonnelle, siège social : 68 rue Clémenceau, 06480 La Colle-sur-Loup, immatriculée au registre du commerce et des sociétés d&apos;Antibes. Représentant légal et directeur de la publication : Jean-René Bollecker, Président.
            </p>
            <p>
              <strong>Contact</strong> : <a href="mailto:contact@6decarreau.com">contact@6decarreau.com</a>, WhatsApp : 06 30 72 60 96.
            </p>
            <p>
              <strong>Hébergeur</strong> : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis.
            </p>
            <p>
              <strong>Propriété intellectuelle</strong> : le nom, le logo et les textes du site sont protégés. Toute reproduction sans autorisation est interdite.
            </p>
            <p>
              <strong>Crédits photographiques</strong> : certaines images, dont des images générées par intelligence artificielle, proviennent de la banque d&apos;images Vecteezy (licence gratuite, qui impose de citer l&apos;auteur). Auteurs : Tatyana Makarova, Thararat Jandee, Emran Hossain, Irina Kryvasheina, Bolea Ionela Larisa et Oleg Gapeenko.
            </p>
            <p>
              <strong>Nature des produits</strong> : les diamants 6 de carreau sont des diamants de laboratoire.
            </p>
            <p>
              <strong>Médiation de la consommation</strong> : conformément aux articles L611-1 et suivants du Code de la consommation, le consommateur peut recourir gratuitement à un médiateur de la consommation : Médiation Professionnelle (SMP), Alteritae, 5 rue Salvaing, 12000 Rodez, site internet :{' '}
              <a href="https://mediateur-consommation-smp.fr" target="_blank" rel="noopener noreferrer">
                mediateur-consommation-smp.fr
              </a>
              , saisine en ligne :{' '}
              <a href="https://mediateur-consommation-smp.fr/demander-une-mediation" target="_blank" rel="noopener noreferrer">
                mediateur-consommation-smp.fr/demander-une-mediation
              </a>
              .
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
