import type { Metadata } from 'next';
import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { sizes, colors } from '@/config/pricing-client';
import { prixMin, prixMax, prixIGI, delai, cardMaxEur } from '@/config/site';

export const metadata: Metadata = {
  title: 'Prix d\'un diamant commémoratif',
  description: `Un seul prix par taille, quelle que soit la forme ou la couleur : de ${new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(3900)} à ${new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(50600)} TTC, certificat, écrin et livraison assurée inclus.`,
  alternates: { canonical: 'https://6decarreau.com/prix' },
  openGraph: {
    title: 'Prix d\'un diamant commémoratif | 6 de carreau',
    description: 'Un seul prix par taille, quelle que soit la forme ou la couleur. Certificat, écrin et livraison assurée inclus.',
    url: 'https://6decarreau.com/prix',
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
    { '@type': 'ListItem', position: 2, name: 'Prix', item: 'https://6decarreau.com/prix' },
  ],
};

const product = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'Diamant commémoratif 6 de carreau',
  description: 'Diamant de laboratoire cultivé et taillé en Suisse à partir du carbone de vos cheveux ou des poils de votre animal. Certificat inclus.',
  brand: { '@type': 'Brand', name: '6 de carreau' },
  offers: {
    '@type': 'AggregateOffer',
    priceCurrency: 'EUR',
    lowPrice: prixMin,
    highPrice: prixMax,
    offerCount: sizes.length,
  },
};

function fmt(n: number) {
  return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n);
}

function fmtMm(n: number) {
  return String(n).replace('.', ',') + ' mm';
}

function fmtCarat(n: number) {
  return String(n).replace('.', ',') + ' ct';
}

export default function Prix() {
  return (
    <>
      <Nav />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(product) }} />
      <main className="prose-page">
        <div className="wrap">
          <h1>Vos tarifs, en toute transparence.</h1>
          <div className="rule" />

          <p>
            Un diamant commémoratif, un seul prix par taille : la couleur et la forme sont une question de regard, elles ne changent pas le tarif. Prix TTC pour une pierre unique, cultivée, taillée et polie en Suisse, avec son certificat 6 de carreau, son écrin, son kit de collecte et sa livraison assurée.
          </p>

          <h2>Tableau des tarifs</h2>
          <table className="price-table">
            <thead>
              <tr>
                <th>Carat</th>
                <th>Diamètre (brillant rond)</th>
                <th>Prix TTC</th>
              </tr>
            </thead>
            <tbody>
              {sizes.map((sz) => (
                <tr key={sz.carat}>
                  <td>{fmtCarat(sz.carat)}</td>
                  <td>{fmtMm(sz.diameterMm)}</td>
                  <td>{fmt(sz.priceEur)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="swatches">
            {colors.map((c) => (
              <div key={c.id} className="swatch-item">
                <span className="swatch-dot" style={{ background: c.swatch }} />
                <span>{c.label}</span>
              </div>
            ))}
          </div>
          <p><strong>Sept couleurs, au même prix.</strong></p>
          <p>Neuf formes de taille, au même prix.</p>

          <h2>Ce qui est inclus</h2>
          <ul>
            <li>Une pierre unique, cultivée, taillée et polie en Suisse.</li>
            <li>Le kit de collecte, envoyé à la commande.</li>
            <li>L&apos;écrin et le certificat 6 de carreau.</li>
            <li>La livraison, prise en charge et remise contre signature.</li>
            <li>Le suivi de votre diamant, étape par étape, dans votre espace personnel.</li>
          </ul>

          <h2>En option</h2>
          <p>
            Le certificat IGI, établi par un laboratoire gemmologique indépendant de référence : {fmt(prixIGI)}. Une courte gravure personnalisée.
          </p>

          <h2>Comment se déroule le paiement</h2>
          <p>
            Vous réglez 50 % à la commande (par carte ou par virement, après réception de votre lien de paiement), puis 50 % à la fin de la fabrication, avant l&apos;envoi de votre diamant. Au-delà de {fmt(cardMaxEur)} par paiement, le règlement se fait par virement.
          </p>

          <h2>Livraison</h2>
          <p>
            La livraison est assurée et suivie, remise contre signature, en France. Une livraison dans un autre pays est possible sur demande : écrivez-nous à <a href="mailto:contact@6decarreau.com">contact@6decarreau.com</a>.
          </p>

          <h2>Délai</h2>
          <p>
            Comptez {delai} à compter de la réception de votre échantillon par le laboratoire. Un délai plus court, ou une pierre de plus de 3 carats : écrivez-nous à <a href="mailto:contact@6decarreau.com">contact@6decarreau.com</a>.
          </p>

          <div className="cta-block">
            <Link className="btn" href="/#creer">Créer mon diamant</Link>
          </div>

          <div className="int-links">
            <span>Découvrir aussi :</span>
            <a href="/diamant-de-cheveux">Diamant de cheveux</a>
            <a href="/diamant-animal-de-compagnie">Diamant animal de compagnie</a>
            <a href="/diamant-naissance">Diamant de naissance</a>
            <a href="/diamant-mariage">Diamant de mariage</a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
