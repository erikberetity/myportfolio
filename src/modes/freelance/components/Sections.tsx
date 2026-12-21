import React from 'react';
import { about, aboutPhotos, approach, services } from '../data/content';
import { Picture } from './Bits';
import styles from './Sections.module.css';

/** Small fanned photo collection; spreads on hover/focus. Only renders when photos exist. */
const PhotoStack: React.FC = () => {
  if (aboutPhotos.length === 0) return null;
  return (
    <ul className={styles.photos} aria-label="A few photos of me">
      {aboutPhotos.slice(0, 4).map((p, i) => (
        <li key={p.caption} className={styles.photo} style={{ ['--i' as string]: i }}>
          <Picture image={p.image} sizes="(max-width: 760px) 60vw, 22vw" />
          <span className={`fl-mono ${styles.photoCaption}`}>{p.caption}</span>
        </li>
      ))}
    </ul>
  );
};

export const About: React.FC = () => (
  <section
    id="about"
    className={`${styles.about} ${aboutPhotos.length ? styles.withPhotos : ''}`}
    aria-labelledby="about-title"
    data-nav="light"
  >
    <div className={`fl-container ${styles.aboutGrid}`}>
      <h2 id="about-title" className={styles.aboutTitle} data-reveal>
        {about.title}
      </h2>

      <PhotoStack />

      <ul className={styles.milestones} aria-label="What I work with">
        {about.focus.map((f, i) => (
          <li key={f.title} data-reveal style={{ ['--d' as string]: i + 2 }}>
            <span className="fl-mono">{f.label}</span>
            <strong>{f.title}</strong>
            <span>{f.detail}</span>
          </li>
        ))}
      </ul>

      <div className={styles.aboutCopy}>
        <p className={styles.aboutLead} data-reveal>
          {about.lead}
        </p>
        {about.paragraphs.map((p, i) => (
          <p key={i} data-reveal style={{ ['--d' as string]: i + 1 }}>
            {p}
          </p>
        ))}
        <p className={styles.signature} data-reveal style={{ ['--d' as string]: 5 }}>
          <span aria-hidden="true">Ерик</span>
          <span className="fl-sr-only">Erik</span>
        </p>
      </div>
    </div>
  </section>
);

export const WhatIDo: React.FC = () => (
  <section id="services" className={styles.services} aria-labelledby="services-title" data-nav="light">
    <div className="fl-container">
      <h2 id="services-title" className={styles.servicesTitle} data-reveal>
        What I do.
      </h2>

      <ol className={styles.serviceList}>
        {services.map((s, i) => (
          <li key={s.title} className={styles.service} data-reveal style={{ ['--d' as string]: i }}>
            <span className={`fl-mono ${styles.serviceIndex}`}>{String(i + 1).padStart(2, '0')}</span>
            <h3 className={styles.serviceTitle}>{s.title}</h3>
            <p className={styles.serviceText}>{s.text}</p>
          </li>
        ))}
      </ol>

      <p className={styles.approach} data-reveal>
        {approach.before}
        {approach.stages.map((stage, i) => (
          <React.Fragment key={stage}>
            <span className={styles.stage} style={{ ['--i' as string]: i }}>
              {stage}
            </span>
            {i < approach.stages.length - 2 ? ', ' : i === approach.stages.length - 2 ? ' and ' : ''}
          </React.Fragment>
        ))}
        {approach.after}
      </p>
    </div>
  </section>
);
