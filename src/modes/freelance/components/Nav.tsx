import React, { useEffect, useRef, useState } from 'react';
import { Monogram } from './Bits';
import { site } from '../data/site';
import styles from './Nav.module.css';

interface NavProps {
  hasWork: boolean;
}

const Nav: React.FC<NavProps> = ({ hasWork }) => {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const links = [
    ...(hasWork ? [{ label: 'Work', href: '#work' }] : []),
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
  ];

  // Hide on scroll down, reveal on scroll up.
  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 24);
        setHidden(y > 240 && y > lastY);
        lastY = y;
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Mobile menu: lock page scroll, close on Escape.
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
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
      className={[styles.nav, scrolled && styles.scrolled, hidden && !open && styles.hidden, open && styles.open]
        .filter(Boolean)
        .join(' ')}
    >
      <div className={`fl-container ${styles.bar}`}>
        <a href="#top" className={styles.brand} aria-label={`Б. ${site.name}, back to top`} onClick={close}>
          <Monogram />
          <span className={styles.brandName}>{site.name}</span>
        </a>

        <nav aria-label="Main" className={styles.desktop}>
          <ul>
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="fl-link">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#contact" className={styles.talk}>
                Let’s Talk
              </a>
            </li>
          </ul>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span className={styles.toggleText}>{open ? 'Close' : 'Menu'}</span>
          <span className={styles.burger} aria-hidden="true" />
        </button>
      </div>

      <div id="mobile-menu" className={styles.sheet} hidden={!open}>
        <nav aria-label="Mobile" className="fl-container">
          <ul>
            {[...links, { label: 'Let’s Talk', href: '#contact' }].map((l, i) => (
              <li key={l.href} style={{ ['--i' as string]: i }}>
                <a href={l.href} onClick={close}>
                  <span className={styles.sheetIndex}>0{i + 1}</span>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <p className={styles.sheetMeta}>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <span>{site.location}</span>
          </p>
        </nav>
      </div>
    </header>
  );
};

export default Nav;
