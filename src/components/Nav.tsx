'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Nav() {
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);
  const pathname = usePathname();

  function close() { setOpen(false); }

  function handleLogoClick(e: React.MouseEvent) {
    close();
    if (pathname === '/') {
      e.preventDefault();
      const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: rm ? 'auto' : 'smooth' });
    }
  }

  function handleNavLink(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
    close();
    e.preventDefault();
    if (pathname === '/') {
      const el = document.getElementById(id);
      if (!el) return;
      const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: rm ? 'auto' : 'smooth', block: 'start' });
    } else {
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination
      window.location.href = '/#' + id;
    }
  }

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [open]);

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
        <Link href="/" aria-label="6 de carreau, retour à l'accueil" onClick={handleLogoClick}>
          <Image
            src="/brand/logo-horizontal-fond-clair.png"
            alt="6 de carreau"
            width={150}
            height={30}
            priority
            style={{ height: 30, width: 'auto' }}
          />
        </Link>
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
          <li><Link href="/#histoires" onClick={(e) => handleNavLink(e, 'histoires')}>Histoires</Link></li>
          <li><Link href="/#creer" onClick={(e) => handleNavLink(e, 'creer')}>Votre diamant</Link></li>
          <li><Link href="/#voyage" onClick={(e) => handleNavLink(e, 'voyage')}>Le processus</Link></li>
          <li><Link href="/#faq" onClick={(e) => handleNavLink(e, 'faq')}>Questions</Link></li>
          <li><Link className="btn" href="/#creer" onClick={(e) => handleNavLink(e, 'creer')}>Créer mon diamant</Link></li>
        </ul>
      </div>
    </nav>
  );
}
