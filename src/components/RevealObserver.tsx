'use client';

import { useEffect } from 'react';

export default function RevealObserver() {
  useEffect(() => {
    // Identify elements already in the viewport BEFORE adding the js class,
    // so their layout position is unaffected by the translateY(28px) the class applies.
    const els = Array.from(document.querySelectorAll<HTMLElement>('.rv'));
    const inView = new Set<HTMLElement>();
    els.forEach((el) => {
      const { top, bottom } = el.getBoundingClientRect();
      if (top < window.innerHeight && bottom > 0) inView.add(el);
    });

    // Add js class (hides all .rv elements), then immediately mark in-view ones as revealed.
    document.documentElement.classList.add('js');
    inView.forEach((el) => el.classList.add('in'));

    // Keep scroll-padding-top in sync with the actual rendered nav height.
    const nav = document.querySelector('nav');
    if (nav) {
      const updatePadding = () => {
        document.documentElement.style.scrollPaddingTop =
          nav.getBoundingClientRect().height + 'px';
      };
      updatePadding();
      const ro = new ResizeObserver(updatePadding);
      ro.observe(nav);
    }

    // Observe remaining elements (not yet in view).
    const toObserve = els.filter((el) => !inView.has(el));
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
        { threshold: 0.08 }
      );
      toObserve.forEach((el) => io.observe(el));
      return () => io.disconnect();
    } else {
      toObserve.forEach((el) => el.classList.add('in'));
    }
  }, []);

  return null;
}
