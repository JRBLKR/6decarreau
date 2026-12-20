import type { Metadata } from 'next';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Politique de confidentialité',
  robots: { index: false, follow: false },
};

export default function Confidentialite() {
  return (
    <>
      <Nav />
      <main className="legal-page">
        <div className="wrap">
          <h1>Politique de confidentialité</h1>
          <div className="rule" />
          <p className="notice">
            Brouillon de travail, non validé. À faire relire par un juriste avant l&apos;ouverture des ventes.
          </p>

          <div className="legal-art">
            <p>
              <strong>Responsable du traitement</strong> : 6 DE CARREAU (coordonnées dans les <a href="/mentions-legales">mentions légales</a>).
            </p>
          </div>

          <div className="legal-art">
            <h2>Données collectées</h2>
            <p>
              Identité (prénom, nom), email, téléphone, adresse de livraison, informations de commande (carat, couleur, options, nom à faire figurer sur le certificat), données de paiement traitées par le prestataire du lien de paiement (le Vendeur n&apos;a pas accès aux numéros de carte), messages envoyés par email ou par WhatsApp, texte à graver et texte libre saisis lors de la commande, identifiant de suivi de la commande. Échantillon de cheveux ou de poils : matière première de fabrication, utilisée uniquement pour la fabrication du diamant.
            </p>
          </div>

          <div className="legal-art">
            <h2>Finalités et bases légales</h2>
            <table>
              <thead>
                <tr>
                  <th>Finalité</th>
                  <th>Base légale</th>
                  <th>Durée de conservation</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Traitement et suivi de la commande, livraison, certificats</td>
                  <td>Exécution du contrat</td>
                  <td>Durée de la relation, puis 5 ans (prescription)</td>
                </tr>
                <tr>
                  <td>Facturation et comptabilité</td>
                  <td>Obligation légale</td>
                  <td>10 ans</td>
                </tr>
                <tr>
                  <td>Réponse aux demandes de contact</td>
                  <td>Intérêt légitime</td>
                  <td>3 ans après le dernier échange</td>
                </tr>
                <tr>
                  <td>Mesure d&apos;audience sans cookie, sécurité du site</td>
                  <td>Intérêt légitime</td>
                  <td>13 mois maximum</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="legal-art">
            <h2>Destinataires</h2>
            <p>
              Qonto et son prestataire de paiement (paiement), Resend (envoi d&apos;emails), Zoho (messagerie), Vercel (hébergement et mesure d&apos;audience), le laboratoire partenaire (transmission du strict nécessaire : numéro de commande, caractéristiques, échantillon ; laboratoire situé en Suisse, pays reconnu comme offrant un niveau de protection adéquat par la Commission européenne), les transporteurs. Certains de ces prestataires sont situés hors de l&apos;Union européenne ; les transferts s&apos;appuient sur les mécanismes prévus par le RGPD.
            </p>
          </div>

          <div className="legal-art">
            <h2>Vos droits</h2>
            <p>
              Accès, rectification, effacement, limitation, opposition, portabilité, retrait du consentement, directives post mortem. Exercice par email à{' '}
              <a href="mailto:contact@6decarreau.com">contact@6decarreau.com</a>. Vous pouvez saisir la CNIL (<a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">cnil.fr</a>).
            </p>
          </div>

          <div className="legal-art">
            <h2>Cookies</h2>
            <p>
              Le site n&apos;utilise pas de cookies de suivi ni publicitaires. Seuls des éléments techniques strictement nécessaires (par exemple la conservation temporaire de votre sélection dans le navigateur) sont utilisés. La mesure d&apos;audience est réalisée sans cookie.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
