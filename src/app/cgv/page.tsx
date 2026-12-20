import type { Metadata } from 'next';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { cardMaxEur } from '@/config/site';

export const metadata: Metadata = {
  title: 'Conditions générales de vente',
  robots: { index: false, follow: false },
};

function fmt(n: number) {
  return new Intl.NumberFormat('fr-FR').format(n);
}

export default function CGV() {
  return (
    <>
      <Nav />
      <main className="legal-page">
        <div className="wrap">
          <h1>Conditions générales de vente</h1>
          <div className="rule" />
          <p className="notice">
            Brouillon de travail, non validé. À faire relire par un juriste (droit de la consommation, vente à distance) avant l&apos;ouverture des ventes.
          </p>

          <div className="legal-art">
            <h2>Article 1. Vendeur et champ d&apos;application.</h2>
            <p>
              Les présentes conditions régissent les ventes à distance conclues sur 6decarreau.com entre 6 DE CARREAU (le « Vendeur », coordonnées dans les mentions légales) et tout consommateur (le « Client »). Passer commande emporte acceptation des présentes.
            </p>
          </div>

          <div className="legal-art">
            <h2>Article 2. Produit.</h2>
            <p>
              Le Vendeur propose des diamants de laboratoire, personnalisés, cultivés à partir du carbone d&apos;un échantillon de cheveux ou de poils (d&apos;une personne, de plusieurs personnes, par exemple deux mèches réunies dans une même pierre, ou d&apos;un animal) fourni par le Client, complété si nécessaire par un carbone complémentaire, ce dont le Client est informé avant le lancement de la fabrication. La croissance, la taille et le polissage du diamant sont réalisés en Suisse par un laboratoire partenaire sélectionné par le Vendeur. Les caractéristiques (carat, diamètre, couleur, taille de coupe) sont celles choisies lors de la commande. Les couleurs et visuels présentés sont indicatifs. La couleur finale peut varier légèrement, sans que cela constitue un défaut. Le Client peut faire graver au laser, sur le rondiste de la pierre, un texte court (24 caractères au maximum). Le Vendeur ne garantit pas qu&apos;un diamant contient exactement le carbone d&apos;une personne précise.
            </p>
          </div>

          <div className="legal-art">
            <h2>Article 3. Prix.</h2>
            <p>
              Les prix sont indiqués en euros, toutes taxes comprises (TVA applicable à la date de commande). Le prix applicable est celui affiché au moment de la commande. Les frais de kit, d&apos;écrin, d&apos;envoi assuré du kit et de livraison de la pierre sont inclus. Les options (certificat IGI) sont facturées en sus au prix affiché. Le prix est le même pour toutes les couleurs et toutes les formes de taille proposées. Les pierres de plus de 3 carats et un délai accéléré font l&apos;objet d&apos;un devis.
            </p>
          </div>

          <div className="legal-art">
            <h2>Article 4. Commande.</h2>
            <p>
              La commande suit les étapes du tunnel : choix de la pierre, informations du Client, acceptation des présentes, validation de la commande. Elle est confirmée par email. Le Vendeur peut refuser ou annuler une commande en cas de paiement non abouti ou de motif légitime, avec remboursement intégral des sommes versées.
            </p>
          </div>

          <div className="legal-art">
            <h2>Article 5. Paiement.</h2>
            <p>
              Le prix est payable en deux fois : 50 % à la commande (acompte), 50 % à la fin de la fabrication et avant l&apos;expédition de la pierre (solde). Après la commande, le Vendeur envoie au Client par e-mail un lien de paiement sécurisé et ses coordonnées bancaires. Moyens de paiement : carte bancaire (via le lien de paiement sécurisé) et virement. Au-delà de {fmt(cardMaxEur)} euros par paiement, le règlement se fait par virement. Le Vendeur n&apos;a pas accès aux numéros de carte. En cas de défaut de paiement du solde dans les 30 jours suivant une demande, le Vendeur peut, après mise en demeure restée sans effet, résoudre la vente.
            </p>
          </div>

          <div className="legal-art">
            <h2>Article 6. Échantillon.</h2>
            <p>
              Après la commande, le Vendeur envoie un kit de collecte. Le Client s&apos;engage à fournir un échantillon qui provient bien de la personne ou de l&apos;animal indiqués, conforme à la notice, et à disposer, pour toute personne dont il fournit les cheveux, de son accord (ou, pour un mineur, de celui de son représentant légal). Le Client s&apos;engage à retourner l&apos;échantillon avec la fiche d&apos;identification. L&apos;échantillon est transformé au cours de la fabrication et ne peut pas être restitué.
            </p>
          </div>

          <div className="legal-art">
            <h2>Article 7. Délais.</h2>
            <p>
              Le délai indicatif de fabrication est compris entre 9 et 12 mois à compter de la réception de l&apos;échantillon exploitable par le laboratoire. Il dépend notamment de la taille et de la couleur choisies. Le Vendeur s&apos;engage à livrer au plus tard 12 mois après la réception de l&apos;échantillon exploitable. Passé ce délai, le Client peut rompre le contrat dans les conditions de l&apos;article L216-2 du Code de la consommation. Un délai plus court peut être convenu en option sur devis.
            </p>
          </div>

          <div className="legal-art">
            <h2>Article 8. Droit de rétractation.</h2>
            <p>
              Conformément à l&apos;article L221-28, 3° du Code de la consommation, le droit de rétractation ne s&apos;applique pas aux biens confectionnés selon les spécifications du consommateur ou nettement personnalisés. Le diamant est fabriqué à partir de l&apos;échantillon du Client : ce droit ne s&apos;applique donc pas.
            </p>
          </div>

          <div className="legal-art">
            <h2>Article 10. Livraison.</h2>
            <p>
              La pierre est expédiée par un transporteur spécialisé dans les objets de valeur, assurée, avec suivi et remise contre signature, après paiement intégral, à l&apos;adresse indiquée par le Client. La livraison est assurée en France ; les autres pays sont desservis sur demande, après accord du Vendeur, qui précise avant la commande les éventuelles formalités et frais douaniers. Le Client vérifie le colis à réception et formule ses réserves auprès du transporteur. Le transfert des risques a lieu à la remise du colis au Client.
            </p>
          </div>

          <div className="legal-art">
            <h2>Article 11. Certificats.</h2>
            <p>
              Chaque diamant est livré avec un certificat 6 de carreau. Un certificat IGI est fourni si le Client l&apos;a choisi en option. Un certificat atteste des caractéristiques de la pierre, il n&apos;atteste pas que la pierre contient le carbone d&apos;une personne déterminée.
            </p>
          </div>

          <div className="legal-art">
            <h2>Article 12. Garanties légales.</h2>
            <p>
              Le Client bénéficie de la garantie légale de conformité (articles L217-3 et suivants du Code de la consommation) et de la garantie des vices cachés (articles 1641 et suivants du Code civil).
            </p>
          </div>

          <div className="legal-art">
            <h2>Article 13. Responsabilité.</h2>
            <p>
              Le Vendeur est responsable de la bonne exécution du contrat. Il n&apos;est pas responsable des retards ou défauts dus à un cas de force majeure ou à un échantillon inexploitable du fait du Client.
            </p>
          </div>

          <div className="legal-art">
            <h2>Article 14. Données personnelles.</h2>
            <p>Voir la <a href="/confidentialite">politique de confidentialité</a>.</p>
          </div>

          <div className="legal-art">
            <h2>Article 15. Médiation et litiges.</h2>
            <p>
              En cas de litige, le Client peut contacter le Vendeur par écrit. À défaut de solution amiable, il peut recourir gratuitement au médiateur de la consommation : Médiation Professionnelle (SMP), Alteritae, 5 rue Salvaing, 12000 Rodez,{' '}
              <a href="https://mediateur-consommation-smp.fr" target="_blank" rel="noopener noreferrer">
                mediateur-consommation-smp.fr
              </a>
              , saisine en ligne sur{' '}
              <a href="https://mediateur-consommation-smp.fr/demander-une-mediation" target="_blank" rel="noopener noreferrer">
                mediateur-consommation-smp.fr/demander-une-mediation
              </a>
              . Le droit français est applicable. Le Client peut saisir la juridiction territorialement compétente selon les règles du Code de la consommation.
            </p>
          </div>

          <div className="legal-art">
            <h2>Article 16. Modification.</h2>
            <p>
              Les CGV applicables sont celles en vigueur à la date de la commande.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
