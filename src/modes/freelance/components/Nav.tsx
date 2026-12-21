import React, { useEffect, useRef, useState } from 'react';
import { MagneticLink, Monogram } from './Bits';
import { site } from '../data/site';
import styles from './Nav.module.css';

const Nav: React.FC<{ hasWork: boolean }> = ({ hasWork }) => {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const toggleRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  const links = [
    hasWork ? { label: 'Work', href: '#work' } : { label: 'Playground', href: '#playground' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ];

  // Hide on scroll down, show on scroll up.
  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 40);
        setHidden(y > 320 && y > lastY + 2);
        if (y < lastY - 2) setHidden(false);
        lastY = y;
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Match the colour of whatever section sits under the bar.
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-nav]'));
    if (!('IntersectionObserver' in window) || !sections.length) return;
    // Keep a live record of which sections touch the top band, and follow the one that covers
    // most of it. Reacting only to "entered" events left the theme stuck when a 1px sliver of
    // the previous section stayed in the band after an anchor jump.
    const covering = new Map<Element, number>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) covering.set(e.target, e.intersectionRect.height);
          else covering.delete(e.target);
        });
        let best: Element | null = null;
        let bestH = -1;
        covering.forEach((h, el) => {
          if (h > bestH) {
            best = el;
            bestH = h;
          }
        });
        if (best) setTheme((best as HTMLElement).dataset.nav === 'dark' ? 'dark' : 'light');
      },
      { rootMargin: '0px 0px -96% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // Full-screen menu: lock scroll, Escape closes, Tab stays inside.
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const focusables = () =>
      Array.from(sheetRef.current?.querySelectorAll<HTMLElement>('a, button') ?? []).concat(
        toggleRef.current ? [toggleRef.current] : []
      );
    focusables()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (e.key === 'Tab') {
        const f = focusables();
        const i = f.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && i <= 0) {
          e.preventDefault();
          f[f.length - 1].focus();
        } else if (!e.shiftKey && i === f.length - 1) {
          e.preventDefault();
          f[0].focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      className={[
        styles.nav,
        theme === 'dark' && styles.dark,
        scrolled && styles.scrolled,
        hidden && !open && styles.hidden,
        open && styles.open,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className={styles.bar}>
        <a href="#top" className={styles.brand} aria-label={`Б. ${site.name}, back to top`} onClick={close}>
          <Monogram />
        </a>

        {site.availability.show && (
          <p className={`fl-mono ${styles.status}`}>
            <span className={styles.pulse} aria-hidden="true" />
            {site.availability.text}
          </p>
        )}

        <nav aria-label="Main" className={styles.links}>
          <ul>
            {links.map((l) => (
              <li key={l.href}>
                <MagneticLink href={l.href} strength={0.35} className={styles.link}>
                  {l.label}
                </MagneticLink>
              </li>
            ))}
          </ul>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="menu-sheet"
          onClick={() => setOpen((o) => !o)}
        >
          <span>{open ? 'Close' : 'Menu'}</span>
          <span className={styles.burger} aria-hidden="true" />
        </button>
      </div>

      <div id="menu-sheet" ref={sheetRef} className={styles.sheet} hidden={!open} aria-label="Menu">
        <nav aria-label="Mobile">
          <ul className={styles.sheetLinks}>
            {links.map((l, i) => (
              <li key={l.href} style={{ ['--i' as string]: i }}>
                <a href={l.href} onClick={close}>
                  <span className={`fl-mono ${styles.sheetIndex}`}>0{i + 1}</span>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.sheetFoot}>
          <a href={`mailto:${site.email}`} className={styles.sheetEmail}>
            {site.email}
          </a>
          <ul className={styles.sheetSocials}>
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.url} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          {site.availability.show && (
            <p className="fl-mono">
              <span className={styles.pulse} aria-hidden="true" /> {site.availability.text}
            </p>
          )}
        </div>
      </div>
    </header>
  );
};

export default Nav;
