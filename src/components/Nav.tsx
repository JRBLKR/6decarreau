'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';

export default function Nav() {
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);

  function close() { setOpen(false); }

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [open]);

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) close();
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  return (
    <nav ref={navRef}>
      <div className="wrap">
        <a href="#top" onClick={close}>
          <Image
            src="/brand/logo-horizontal-fond-clair.png"
            alt="6 de carreau"
            width={150}
            height={30}
            priority
            style={{ height: 30, width: 'auto' }}
          />
        </a>
        <button
          className="hamburger"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
        <ul className={open ? 'open' : undefined}>
          <li><a href="#histoires" onClick={close}>Histoires</a></li>
          <li><a href="#creer" onClick={close}>Votre diamant</a></li>
          <li><a href="#voyage" onClick={close}>Le processus</a></li>
          <li><a href="#faq" onClick={close}>Questions</a></li>
          <li><a className="btn" href="#creer" onClick={close}>Créer mon diamant</a></li>
        </ul>
      </div>
    </nav>
  );
}
