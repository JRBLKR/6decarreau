'use client';

import Link from 'next/link';

export default function Histoires() {
  return (
    <section className="histoires" id="histoires">
      <div className="wrap">
        <h2 className="rv">À chaque histoire son diamant.</h2>
        <div className="rule rv" />
        <div className="cards">
          <div className="card rv">
            <div className="in">
              <div className="ph" style={{ backgroundImage: 'url(/img/naissance.jpg)' }} />
              <div className="txt">
                <span className="caps">Naissance</span>
                <h3>La plus belle des premières fois.</h3>
                <p>Une mèche des premiers cheveux de votre bébé devient un diamant : un souvenir précieux à offrir, transmettre, porter.</p>
                <Link href="/diamant-naissance" className="card-more">En savoir plus →</Link>
              </div>
            </div>
          </div>
          <div className="card rv d1">
            <div className="in">
              <div className="ph" style={{ backgroundImage: 'url(/img/mariage.jpg)' }} />
              <div className="txt">
                <span className="caps">Mariage</span>
                <h3>Deux histoires, un seul diamant.</h3>
                <p>Une mèche de chacun, réunies dans la même pierre : le symbole de votre union, à garder toute une vie.</p>
                <Link href="/diamant-mariage" className="card-more">En savoir plus →</Link>
              </div>
            </div>
          </div>
          <div className="card rv d2">
            <div className="in">
              <div className="ph" style={{ backgroundImage: 'url(/img/animal-patte.jpg)' }} />
              <div className="txt">
                <span className="caps">Animaux</span>
                <h3>Votre plus fidèle compagnon.</h3>
                <p>Quelques poils recueillis au brossage suffisent : un geste doux pour garder près de vous celui que vous aimez.</p>
                <Link href="/diamant-animal-de-compagnie" className="card-more">En savoir plus →</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
