import React, { useState } from 'react';
import { Arrow, Monogram } from './Bits';
import { site } from '../data/site';
import styles from './Closing.module.css';

export const Contact: React.FC<{ index: string }> = ({ index }) => {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <section id="contact" className={`fl-dark ${styles.contact}`} aria-labelledby="contact-title" data-nav="dark">
      <div className="fl-container">
        <span className="fl-label" data-reveal>
          <b>({index})</b> Let’s talk
        </span>
        <h2 id="contact-title" className={styles.title} data-reveal style={{ ['--d' as string]: 1 }}>
          Have something <span className="fl-em">in mind?</span>
        </h2>

        <div className={styles.grid}>
          <p className={styles.text} data-reveal style={{ ['--d' as string]: 2 }}>
            Tell me a little about your business, your ideas, or simply say hello. I’d love to hear from you.
          </p>

          <div className={styles.emailBlock} data-reveal style={{ ['--d' as string]: 3 }}>
            <a href={`mailto:${site.email}`} className={styles.email}>
              <span className="fl-link fl-link--always">{site.email}</span>
              <Arrow direction="out" />
            </a>
            <button type="button" onClick={copy} className={styles.copy}>
              {copied ? 'Copied ✓' : 'Copy email'}
            </button>
            <span className="fl-sr-only" aria-live="polite">
              {copied ? 'Email address copied to clipboard' : ''}
            </span>
          </div>
        </div>

        <ul className={styles.socials} data-reveal style={{ ['--d' as string]: 4 }}>
          {site.socials.map((s) => (
            <li key={s.label}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="fl-link">
                {s.label}
                <span className="fl-sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
          <li className={styles.location}>{site.location}</li>
        </ul>
      </div>
    </section>
  );
};

export const Footer: React.FC = () => (
  <footer className={`fl-dark ${styles.footer}`} data-nav="dark">
    <div className={`fl-container ${styles.footerInner}`}>
      <a href="#top" className={styles.bigMark} aria-label="Б. Back to top">
        <Monogram className={styles.bigMarkGlyph} />
      </a>

      <div className={styles.footerRow}>
        <span>
          © {new Date().getFullYear()} {site.name}
        </span>
        <span>{site.location}</span>
        <ul className={styles.footerSocials}>
          {site.socials.map((s) => (
            <li key={s.label}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="fl-link">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        <a href="#top" className={styles.top}>
          Back to top <Arrow direction="up" />
        </a>
      </div>
    </div>
  </footer>
);
