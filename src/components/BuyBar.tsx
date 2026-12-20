'use client';

import { useEffect, useRef, useState } from 'react';

type BarState = {
  summary: string;
  price: string;
};

export default function BuyBar() {
  const [visible, setVisible] = useState(false);
  const [bar, setBar] = useState<BarState>({ summary: '', price: '' });
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onScroll() {
      const hero = document.getElementById('top');
      const creer = document.getElementById('creer');
      const footer = document.querySelector('footer');
      if (!hero) return;

      const y = window.scrollY;
      const past = y > hero.offsetHeight * 0.7;

      const nearFooter = footer
        ? footer.getBoundingClientRect().top < window.innerHeight - 40
        : false;

      if (creer) {
        const r = creer.getBoundingClientRect();
        const inCfg = r.top < window.innerHeight * 0.5 && r.bottom > window.innerHeight * 0.4;
        setVisible(past && !inCfg && !nearFooter);
      } else {
        setVisible(past && !nearFooter);
      }
    }

    function onUpdateBar(e: Event) {
      const ce = e as CustomEvent<BarState>;
      setBar(ce.detail);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('updatebar', onUpdateBar);
    onScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('updatebar', onUpdateBar);
    };
  }, []);

  return (
    <div className={`bar${visible ? ' on' : ''}`} ref={barRef}>
      <div className="wrap">
        <div className="info">
          {bar.summary && <small className="caps">{bar.summary}</small>}
          {bar.price && <b>{bar.price}</b>}
        </div>
        <a className="btn" href="#creer">Créer mon diamant</a>
      </div>
    </div>
  );
}
