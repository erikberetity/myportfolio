import React from 'react';
import { Arrow, Picture } from './Bits';
import { site } from '../data/site';
import type { ResponsiveImage } from '../data/projects';
import portrait480Avif from '../assets/img/portrait-480.avif';
import portrait480Webp from '../assets/img/portrait-480.webp';
import portrait920Avif from '../assets/img/portrait-920.avif';
import portrait920Webp from '../assets/img/portrait-920.webp';
import styles from './Hero.module.css';

const portrait: ResponsiveImage = {
  avif: `${portrait480Avif} 480w, ${portrait920Avif} 920w`,
  webp: `${portrait480Webp} 480w, ${portrait920Webp} 920w`,
  fallback: portrait920Webp,
  width: 920,
  height: 1150,
  alt: 'Black-and-white portrait of Erik Beretity.',
};

// Headline split into words for the staggered entrance; `em` marks the serif italic word.
const headline: { word: string; em?: boolean }[] = [
  { word: 'Good' },
  { word: 'businesses' },
  { word: 'deserve' },
  { word: 'beautiful', em: true },
  { word: 'websites.' },
];

const Hero: React.FC<{ hasWork: boolean }> = ({ hasWork }) => (
  <section className={styles.hero} aria-labelledby="hero-title">
    <div className={`fl-container ${styles.grid}`}>
      <div className={styles.topline}>
        <span className="fl-label">
          <b>(00)</b> Independent web developer
        </span>
        {site.availability.show && (
          <span className={styles.availability}>
            <span className={styles.pulse} aria-hidden="true" />
            {site.availability.text}
          </span>
        )}
      </div>

      <h1 id="hero-title" className={styles.title}>
        {headline.map(({ word, em }, i) => (
          <React.Fragment key={word}>
            <span className={styles.wordMask}>
              <span className={`${styles.word} ${em ? 'fl-em' : ''}`} style={{ ['--i' as string]: i }}>
                {word}
              </span>
            </span>{' '}
          </React.Fragment>
        ))}
      </h1>

      <div className={styles.intro}>
        <p className={styles.lead}>
          Hey, I’m Erik — an IT engineer and independent web developer based in Szeged, Hungary. I design and build
          websites for businesses that want their online presence to reflect the quality of their work.
        </p>
        <div className={styles.ctas}>
          <a href={hasWork ? '#work' : '#services'} className="fl-btn fl-btn--solid">
            {hasWork ? 'Explore my work' : 'See what I do'} <Arrow direction="down" />
          </a>
          <a href="#contact" className="fl-btn fl-btn--ghost">
            Let’s talk <Arrow />
          </a>
        </div>
      </div>

      <figure className={styles.portrait}>
        <div className={styles.portraitFrame}>
          <Picture image={portrait} sizes="(max-width: 860px) 70vw, 30vw" priority />
        </div>
        <figcaption className={styles.caption}>
          <span>Erik Beretity</span>
          <span>{site.coordinates}</span>
        </figcaption>
      </figure>
    </div>
  </section>
);

export default Hero;
