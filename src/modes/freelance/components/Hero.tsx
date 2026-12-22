import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { MagneticLink, Picture, RotatingBadge, Arrow } from './Bits';
import { site } from '../data/site';
import type { ResponsiveImage } from '../data/projects';
import cut640Avif from '../assets/img/portrait-cutout-640.avif';
import cut640Webp from '../assets/img/portrait-cutout-640.webp';
import cut980Avif from '../assets/img/portrait-cutout-980.avif';
import cut980Webp from '../assets/img/portrait-cutout-980.webp';
import cut1308Avif from '../assets/img/portrait-cutout-1308.avif';
import cut1308Webp from '../assets/img/portrait-cutout-1308.webp';
import styles from './Hero.module.css';

const portrait: ResponsiveImage = {
  avif: `${cut640Avif} 640w, ${cut980Avif} 980w, ${cut1308Avif} 1308w`,
  webp: `${cut640Webp} 640w, ${cut980Webp} 980w, ${cut1308Webp} 1308w`,
  fallback: cut980Webp,
  width: 1308,
  height: 1060,
  alt: 'Black-and-white portrait of Erik Beretity, chin raised, looking into the camera.',
};

/** One script layer of the name; each letter can rise in or out with a stagger. */
const NameLayer: React.FC<{ words: string[]; className: string; delayBase?: number }> = ({
  words,
  className,
  delayBase = 0,
}) => {
  let n = 0;
  return (
    <span className={className} aria-hidden="true">
      {words.map((w) => (
        <span key={w} className={styles.word}>
          {Array.from(w).map((ch, i) => (
            <span key={i} className={styles.char}>
              <span style={{ ['--i' as string]: n++ + delayBase }}>{ch}</span>
            </span>
          ))}
        </span>
      ))}
    </span>
  );
};

const Hero: React.FC<{ hasWork: boolean }> = ({ hasWork }) => {
  const heroRef = useRef<HTMLElement>(null);
  const latinRef = useRef<HTMLSpanElement>(null);
  const cyrRef = useRef<HTMLSpanElement>(null);
  const [cyrillic, setCyrillic] = useState(false);
  const [pinned, setPinned] = useState(false); // toggled with the button (touch / keyboard)
  const reduce = useReducedMotion();

  // Depth: the name drifts a little faster than the portrait while leaving the hero.
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const nameY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '-28%']);
  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '6%']);

  // Scale the Cyrillic layer so both scripts occupy exactly the same width.
  const fit = useCallback(() => {
    const lat = latinRef.current;
    const cyr = cyrRef.current;
    if (!lat || !cyr) return;
    cyr.style.setProperty('--fit', '1');
    const k = lat.getBoundingClientRect().width / Math.max(1, cyr.getBoundingClientRect().width);
    cyr.style.setProperty('--fit', String(k));
  }, []);
  useEffect(() => {
    fit();
    document.fonts?.ready.then(fit);
    const ro = new ResizeObserver(fit);
    if (latinRef.current) ro.observe(latinRef.current);
    return () => ro.disconnect();
  }, [fit]);

  const showCyr = cyrillic || pinned;

  return (
    <section ref={heroRef} className={styles.hero} aria-labelledby="hero-name" data-nav="light">
      <motion.h1
        id="hero-name"
        className={`${styles.name} ${showCyr ? styles.isCyr : ''}`}
        style={{ y: nameY }}
        aria-label={site.name}
        onPointerEnter={(e) => e.pointerType === 'mouse' && setCyrillic(true)}
        onPointerLeave={() => setCyrillic(false)}
      >
        <span ref={latinRef} className={styles.layerWrap}>
          <NameLayer words={site.nameLatin} className={styles.latin} />
        </span>
        <span ref={cyrRef} className={styles.cyrWrap}>
          <NameLayer words={site.nameCyrillic} className={styles.cyrillic} />
        </span>
      </motion.h1>

      <motion.div className={styles.portrait} style={{ y: portraitY }}>
        <Picture
          image={portrait}
          sizes="(max-width: 760px) 125vw, (max-width: 1100px) 78vw, 62vw"
          priority
          draggable={false}
        />
      </motion.div>

      <div className={styles.lede}>
        <p className={styles.role}>
          {site.role.map((line, i) => (
            <React.Fragment key={line}>
              {i > 0 && <br />}
              {line}
            </React.Fragment>
          ))}
        </p>
        <p className={styles.intro}>{site.intro}</p>
        <div className={styles.ctas}>
          <MagneticLink href={hasWork ? '#work' : '#playground'} className={styles.cta}>
            {hasWork ? 'See the work' : 'Try the playground'} <Arrow direction="down" />
          </MagneticLink>
          <MagneticLink href="#contact" className={styles.cta}>
            Get in touch <Arrow />
          </MagneticLink>
        </div>
      </div>

      <div className={styles.aside}>
        <p className="fl-mono">
          {site.location}.{" "}
          <br />
          {site.reach}.
        </p>
        <button
          type="button"
          className={`fl-mono ${styles.script}`}
          aria-pressed={pinned}
          onClick={() => setPinned((p) => !p)}
          title="Show my name in Serbian Cyrillic"
        >
          <span className={pinned ? '' : styles.on}>Lat</span>
          <span aria-hidden="true">/</span>
          <span className={pinned ? styles.on : ''} lang="sr-Cyrl">
            Ћир
          </span>
          <span className="fl-sr-only">— show my name in Serbian Cyrillic</span>
        </button>
      </div>

      {hasWork ? (
        <RotatingBadge text="Scroll to selected work" href="#work" label="Scroll to selected work" className={styles.badge} />
      ) : (
        <RotatingBadge text="Scroll to the playground" href="#playground" label="Scroll to the playground" className={styles.badge} />
      )}
    </section>
  );
};

export default Hero;
