'use client';

import { useEffect } from 'react';

export default function Suisse() {
  useEffect(() => {
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (rm) return;

    const sec = document.getElementById('suisse');
    const pbg = document.getElementById('pbg');
    if (!sec || !pbg) return;

    function onScroll() {
      if (!sec || !pbg) return;
      const s = sec.getBoundingClientRect();
      if (s.bottom > 0 && s.top < window.innerHeight) {
        pbg.style.transform = `translate3d(0,${((s.top + s.height/2 - window.innerHeight/2) * -.12).toFixed(1)}px,0)`;
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section className="suisse" id="suisse">
      <div className="bg" id="pbg" />
      <div className="wrap">
        <h2 className="rv">La précision suisse.</h2>
        <div className="rule rv" />
        <p className="rv d1">
          Votre mèche voyage jusqu&apos;à un laboratoire suisse spécialisé dans la croissance de diamants.
          Votre diamant y est cultivé, taillé et poli, chaque étape étant validée par le spécialiste
          qui en est responsable. Traçabilité complète : de la réception de votre mèche à la remise
          de la pierre, chaque étape est suivie et documentée, pour que votre diamant soit bien le vôtre.
          6 de carreau conçoit l&apos;expérience, sélectionne ses partenaires et reste votre interlocuteur
          unique, de la commande à la remise.
        </p>
        <ul className="facts rv d2">
          <li>
            <b>25 contrôles</b>
            <span>sur 7 points d&apos;inspection, tout au long de la fabrication</span>
          </li>
          <li>
            <b>0,001 g</b>
            <span>de précision, pour une pierre mesurée avec rigueur</span>
          </li>
          <li>
            <b>99,99 %</b>
            <span>de carbone purifié, sans métaux lourds</span>
          </li>
          <li>
            <b>Suivi détaillé</b>
            <span>de la mèche à la remise</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
