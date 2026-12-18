import React from 'react';
import { services, processSteps } from '../data/content';
import styles from './Sections.module.css';

const n = (i: number) => String(i + 1).padStart(2, '0');

export const About: React.FC<{ index: string }> = ({ index }) => {
  const facts: [string, string][] = [
    ['Born & raised', 'Serbia'],
    ['Based in', 'Szeged, Hungary'],
    ['Studied', 'Computer Science Operational Engineering, University of Szeged'],
    ['Day job', 'IT engineer'],
    ['Off screen', 'Tennis, climbing, travelling, new cities'],
  ];

  return (
    <section id="about" className={styles.about} aria-labelledby="about-title" data-nav="light">
      <div className={`fl-container ${styles.aboutGrid}`}>
        <div className={styles.aboutHead}>
          <span className="fl-label" data-reveal>
            <b>({index})</b> About
          </span>
          <h2 id="about-title" className="fl-h2" data-reveal style={{ ['--d' as string]: 1 }}>
            A little about <span className="fl-em">me.</span>
          </h2>
        </div>

        <div className={styles.aboutCopy}>
          <p className={styles.aboutLead} data-reveal>
            Born and raised in Serbia, now based in Hungary, I’ve always been fascinated by the place where technology
            meets creativity.
          </p>
          <p data-reveal style={{ ['--d' as string]: 1 }}>
            I graduated from the University of Szeged in Computer Science Operational Engineering and work full-time as
            an IT engineer.
          </p>
          <p data-reveal style={{ ['--d' as string]: 2 }}>
            Alongside that, I take on a handful of independent web projects each year, working directly with business
            owners to create websites that feel personal, purposeful and genuinely theirs.
          </p>
          <p data-reveal style={{ ['--d' as string]: 3 }}>
            Away from the screen, you’ll probably find me on a tennis court, on a climbing wall, or exploring a new
            city.
          </p>
        </div>

        <dl className={styles.facts}>
          {facts.map(([k, v], i) => (
            <div key={k} data-reveal style={{ ['--d' as string]: i }}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export const Services: React.FC<{ index: string }> = ({ index }) => (
  <section id="services" className={`fl-dark ${styles.services}`} aria-labelledby="services-title" data-nav="dark">
    <div className="fl-container">
      <div className={styles.sectionHead}>
        <span className="fl-label" data-reveal>
          <b>({index})</b> Services
        </span>
        <h2 id="services-title" className="fl-h2" data-reveal style={{ ['--d' as string]: 1 }}>
          How I can <span className="fl-em">help.</span>
        </h2>
      </div>

      <ol className={styles.serviceList}>
        {services.map((s, i) => (
          <li key={s.title} className={styles.service} data-reveal style={{ ['--d' as string]: i }}>
            <span className={styles.serviceIndex}>{n(i)}</span>
            <h3 className={styles.serviceTitle}>{s.title}</h3>
            <p className={styles.serviceText}>{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export const Process: React.FC<{ index: string }> = ({ index }) => (
  <section id="process" className={styles.process} aria-labelledby="process-title" data-nav="light">
    <div className="fl-container">
      <div className={styles.sectionHead}>
        <span className="fl-label" data-reveal>
          <b>({index})</b> Process
        </span>
        <h2 id="process-title" className="fl-h2" data-reveal style={{ ['--d' as string]: 1 }}>
          From first chat <span className="fl-em">to launch.</span>
        </h2>
      </div>

      <ol className={styles.steps}>
        {processSteps.map((s, i) => (
          <li key={s.title} className={styles.step} style={{ ['--d' as string]: i }}>
            <span className={styles.stepLine} data-reveal="line" style={{ ['--d' as string]: i }} />
            <div data-reveal style={{ ['--d' as string]: i + 1 }}>
              <span className={styles.stepIndex}>{n(i)}</span>
              <h3 className={styles.stepTitle}>{s.title}</h3>
              <p className={styles.stepText}>{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);
