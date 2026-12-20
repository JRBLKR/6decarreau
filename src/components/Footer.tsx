import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="frow">
          <div className="fbrand">
            <Link href="/" aria-label="6 de carreau, retour à l'accueil">
              <Image
                src="/brand/monogramme-rond-noir.png"
                alt="6 de carreau"
                width={96}
                height={96}
              />
            </Link>
            <p>Diamants façonnés à partir de vos cheveux, cultivés et taillés en Suisse.</p>
          </div>

          <div className="fcol">
            <h4>Contact</h4>
            <ul>
              <li>
                <a href="mailto:contact@6decarreau.com">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="2"/>
                    <path d="m3.5 7 8.5 6 8.5-6"/>
                  </svg>
                  <span>contact@6decarreau.com</span>
                </a>
              </li>
              <li>
                <a href="https://wa.me/33630726096" target="_blank" rel="noopener">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3.5 20.5 5 16A8.5 8.5 0 1 1 8 19z"/>
                    <path d="M9 9.2c.3 2.2 2.5 4.4 4.8 4.8l1.1-1.2-1.8-1-.8.6c-.7-.3-1.4-1-1.7-1.7l.6-.8-1-1.8z"/>
                  </svg>
                  <span>WhatsApp</span>
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/6decarreau" target="_blank" rel="noopener">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3.5" y="3.5" width="17" height="17" rx="5"/>
                    <circle cx="12" cy="12" r="4"/>
                    <circle cx="17.2" cy="6.8" r=".6" fill="currentColor"/>
                  </svg>
                  <span>Instagram</span>
                </a>
              </li>
              <li>
                <a href="https://www.facebook.com/6decarreau" target="_blank" rel="noopener">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M14 21v-8h2.6l.5-3H14V8.3c0-.9.4-1.5 1.6-1.5h1.6V4.1C16.8 4 15.9 4 15 4c-2.3 0-3.7 1.4-3.7 3.8V10H9v3h2.3v8z"/>
                  </svg>
                  <span>Facebook</span>
                </a>
              </li>
            </ul>
          </div>

          <div className="fcol">
            <h4>Découvrir</h4>
            <ul>
              <li><a href="/diamant-de-cheveux"><span>Diamant de cheveux</span></a></li>
              <li><a href="/diamant-animal-de-compagnie"><span>Diamant animal</span></a></li>
              <li><a href="/diamant-naissance"><span>Diamant de naissance</span></a></li>
              <li><a href="/diamant-mariage"><span>Diamant de mariage</span></a></li>
              <li><a href="/diamant-de-laboratoire"><span>Diamant de laboratoire</span></a></li>
              <li><a href="/prix"><span>Tarifs</span></a></li>
            </ul>
          </div>

          <div className="fcol">
            <h4>Informations</h4>
            <ul>
              <li><a href="/a-propos"><span>À propos</span></a></li>
              <li><Link href="/"><span>Partenaires</span></Link></li>
              <li><a href="/mentions-legales"><span>Mentions légales</span></a></li>
              <li><a href="/cgv"><span>CGV</span></a></li>
              <li><a href="/confidentialite"><span>Confidentialité</span></a></li>
            </ul>
          </div>
        </div>

        <div className="pay">
          Paiement sécurisé{' '}
          <span className="p">Carte bancaire</span>
          <span className="p">Virement</span>
        </div>
        <small>© 6 de carreau</small>
      </div>
    </footer>
  );
}
