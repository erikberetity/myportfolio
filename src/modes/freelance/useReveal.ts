import { useEffect } from 'react';

/**
 * Adds `.is-in` to every [data-reveal] element once it scrolls into view.
 * One shared observer for the whole page; CSS in freelance.css handles the motion
 * (and switches it off for prefers-reduced-motion).
 */
export function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (!('IntersectionObserver' in window)) {
      document.documentElement.classList.add('fl-no-observer');
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}
