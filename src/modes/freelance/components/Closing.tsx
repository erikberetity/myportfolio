import React, { useState } from 'react';
import { Arrow, MagneticLink, Monogram } from './Bits';
import { site } from '../data/site';
import { contact } from '../data/content';
import styles from './Closing.module.css';

/** Contact + footer as one closing composition. */
const Closing: React.FC = () => {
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
    <footer id="contact" className={`fl-dark ${styles.closing}`} aria-labelledby="contact-title" data-nav="dark">
      <div className={`fl-container ${styles.inner}`}>
        <h2 id="contact-title" className={styles.title} data-reveal>
          {contact.title[0]}
          <br />
          {contact.title[1]}
        </h2>

        <div className={styles.grid}>
          <p className={styles.text} data-reveal style={{ ['--d' as string]: 1 }}>
            {contact.text}
          </p>

          <div className={styles.emailBlock} data-reveal style={{ ['--d' as string]: 2 }}>
            <a href={`mailto:${site.email}`} className={styles.email}>
              {site.email}
            </a>
            <button type="button" onClick={copy} className={`fl-mono ${styles.copy}`} data-copied={copied || undefined}>
              {copied ? 'Copied' : 'Copy email'}
            </button>
            <span className="fl-sr-only" aria-live="polite">
              {copied ? 'Email address copied to clipboard' : ''}
            </span>
          </div>
        </div>

        <nav className={styles.links} aria-label="Elsewhere">
          <ul>
            {site.socials.map((s) => (
              <li key={s.label}>
                <MagneticLink href={s.url} target="_blank" rel="noopener noreferrer" className={styles.social}>
                  {s.label} <Arrow direction="out" />
                  <span className="fl-sr-only"> (opens in a new tab)</span>
                </MagneticLink>
              </li>
            ))}
          </ul>
          <MagneticLink href="#top" className={styles.top}>
            Back to top <Arrow direction="up" />
          </MagneticLink>
        </nav>
      </div>

      <div className={styles.bottom}>
        <p className={styles.giant} aria-hidden="true">
          {site.nameCyrillic.map((w) => (
            <span key={w}>{w}</span>
          ))}
        </p>
        <div className={`fl-container fl-mono ${styles.bar}`}>
          <Monogram className={styles.mark} />
          <span>
            © {new Date().getFullYear()} {site.name}
          </span>
          <span className={styles.barNote}>↑ My name in Serbian Cyrillic</span>
        </div>
      </div>
    </footer>
  );
};

export default Closing;
