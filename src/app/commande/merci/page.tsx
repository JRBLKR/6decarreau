import type { Metadata } from 'next';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

export const instant = false;

export const metadata: Metadata = {
  title: 'Commande reçue',
  robots: { index: false, follow: false },
};

export default async function CommandeMerci({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) {
  const { id } = await searchParams;

  return (
    <>
      <Nav />
      <main className="prose-page">
        <div className="wrap">
          <h1>Votre commande est enregistrée.</h1>
          <div className="rule" />

          {id && (
            <p>
              Numéro de commande : <strong>{id}</strong>
            </p>
          )}

          <p>
            Nous avons bien reçu votre commande. Un e-mail de confirmation vient de vous être envoyé.
          </p>

          <p>
            Sous 24 h, nous vous contacterons par e-mail avec votre lien de paiement sécurisé et nos coordonnées bancaires pour l&apos;acompte de 50 %. Dès réception de l&apos;acompte, votre kit de collecte part.
          </p>

          <p>
            Une question ? Écrivez-nous à{' '}
            <a href="mailto:contact@6decarreau.com">contact@6decarreau.com</a>{' '}
            en indiquant votre numéro de commande.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
