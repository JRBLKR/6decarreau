'use client';

import { useRef } from 'react';

const CHAPITRES = [
  {
    n: 'I',
    title: 'Le choix',
    body: 'Vous choisissez la taille, la forme, la couleur. Le reste est une affaire de patience.',
    em: 'Acompte de 50 %. Un identifiant de suivi unique est attribué à votre commande.',
  },
  {
    n: 'II',
    title: 'Le kit',
    body: 'Quelques jours plus tard, un coffret arrive chez vous. Il contient de quoi nous confier une mèche de cheveux ou des poils en toute sécurité.',
    em: null,
  },
  {
    n: 'III',
    title: 'La mèche',
    body: "Un geste simple, presque intime : vous coupez une mèche, ou vous brossez votre compagnon. C'est la seule matière qui compte.",
    em: "Environ 5 g de cheveux ou de poils suffisent. Envoi retour assuré, avec fiche d'identification.",
  },
  {
    n: 'IV',
    title: 'La braise',
    body: "Au laboratoire, votre mèche passe par le feu. Il n'en reste que l'essentiel : du carbone, que l'on affine jusqu'à ne garder que lui.",
    em: 'Une purification minutieuse : plus de 80 heures par diamant.',
  },
  {
    n: 'V',
    title: 'La pression',
    body: "Sous une chaleur et une pression proches de celles des profondeurs de la Terre, le carbone se réorganise, atome après atome, en cristal. Il prend son temps.",
    em: "Plusieurs mois. Suivi en ligne, et un email à chaque grande étape.",
  },
  {
    n: 'VI',
    title: 'La taille',
    body: "Le cristal brut est encore muet. Le tailleur le révèle, facette après facette, jusqu'à ce que la lumière y entre et s'y attarde.",
    em: "Taille et polissage inclus. 25 contrôles qualité sur l'ensemble du parcours.",
  },
  {
    n: 'VII',
    title: 'La remise',
    body: "Votre diamant vous est remis dans son écrin, avec son certificat. Il est prêt à être serti, offert, transmis.",
    em: "Solde de 50 % avant l'envoi. Livraison assurée, suivie, contre signature.",
  },
];

export default function Voyage() {
  const chapRef = useRef<HTMLDivElement>(null);

  function step(d: number) {
    if (!chapRef.current) return;
    const article = chapRef.current.querySelector('article');
    if (!article) return;
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    chapRef.current.scrollBy({
      left: d * (article.offsetWidth + 22),
      behavior: rm ? 'auto' : 'smooth',
    });
  }

  return (
    <section className="voyage" id="voyage">
      <div className="wrap">
        <div className="top">
          <div className="rv">
            <h2>Le voyage de la mèche au diamant.</h2>
            <div className="rule" />
            <p className="intro">
              Un diamant se fait avec patience. Comptez entre 9 et 12 mois à partir de la
              réception de votre échantillon, le temps de mener chaque étape avec soin.
            </p>
          </div>
          <div className="arrows">
            <button aria-label="Chapitre précédent" onClick={() => step(-1)}>&#8592;</button>
            <button aria-label="Chapitre suivant" onClick={() => step(1)}>&#8594;</button>
          </div>
        </div>
        <div className="chap" ref={chapRef}>
          {CHAPITRES.map((ch) => (
            <article key={ch.n}>
              <div className="n">{ch.n}</div>
              <h3>{ch.title}</h3>
              <p>{ch.body}</p>
              {ch.em && <em>{ch.em}</em>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
