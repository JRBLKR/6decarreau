'use client';

export default function Histoires() {
  function handleCard(pour: string) {
    window.dispatchEvent(new CustomEvent('setpour', { detail: { pour } }));
    const creer = document.getElementById('creer');
    if (creer) {
      const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      creer.scrollIntoView({ behavior: rm ? 'auto' : 'smooth' });
    }
  }

  return (
    <section className="histoires" id="histoires">
      <div className="wrap">
        <h2 className="rv">À chaque histoire son diamant.</h2>
        <div className="rule rv" />
        <div className="cards">
          <div
            role="button"
            tabIndex={0}
            className="card rv"
            onClick={() => handleCard('naissance')}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') handleCard('naissance'); }}
          >
            <div className="in">
              <div className="ph" style={{ backgroundImage: 'url(/img/naissance.jpg)' }} />
              <div className="txt">
                <span className="caps">Naissance</span>
                <h3>La plus belle des premières fois.</h3>
                <p>Une mèche des premiers cheveux de votre bébé devient un diamant : un souvenir précieux à offrir, transmettre, porter.</p>
                <span className="go">Créer ce diamant</span>
                <a
                  href="/diamant-naissance"
                  className="card-more"
                  onClick={(e) => e.stopPropagation()}
                >
                  En savoir plus
                </a>
              </div>
            </div>
          </div>
          <div
            role="button"
            tabIndex={0}
            className="card rv d1"
            onClick={() => handleCard('mariage')}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') handleCard('mariage'); }}
          >
            <div className="in">
              <div className="ph" style={{ backgroundImage: 'url(/img/mariage.jpg)' }} />
              <div className="txt">
                <span className="caps">Mariage</span>
                <h3>Deux histoires, un seul diamant.</h3>
                <p>Une mèche de chacun, réunies dans la même pierre : le symbole de votre union, à garder toute une vie.</p>
                <span className="go">Créer ce diamant</span>
                <a
                  href="/diamant-mariage"
                  className="card-more"
                  onClick={(e) => e.stopPropagation()}
                >
                  En savoir plus
                </a>
              </div>
            </div>
          </div>
          <div
            role="button"
            tabIndex={0}
            className="card rv d2"
            onClick={() => handleCard('animal')}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') handleCard('animal'); }}
          >
            <div className="in">
              <div className="ph" style={{ backgroundImage: 'url(/img/animal-patte.jpg)' }} />
              <div className="txt">
                <span className="caps">Animaux</span>
                <h3>Votre plus fidèle compagnon.</h3>
                <p>Quelques poils recueillis au brossage suffisent : un geste doux pour garder près de vous celui que vous aimez.</p>
                <span className="go">Créer ce diamant</span>
                <a
                  href="/diamant-animal-de-compagnie"
                  className="card-more"
                  onClick={(e) => e.stopPropagation()}
                >
                  En savoir plus
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
