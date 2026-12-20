'use client';

import { useEffect } from 'react';

export default function RevealObserver() {
  useEffect(() => {
    document.documentElement.classList.add('js');

    const els = document.querySelectorAll<HTMLElement>('.rv');

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      els.forEach((el) => io.observe(el));
      return () => io.disconnect();
    } else {
      els.forEach((el) => el.classList.add('in'));
    }
  }, []);

  return null;
}
