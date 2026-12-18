import React, { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Arrow, MagneticLink, Picture } from './Bits';
import type { Project } from '../data/projects';
import styles from './Work.module.css';

/** Desktop: drag/keyboard slider. */
const CompareSlider: React.FC<{ project: Project }> = ({ project }) => {
  const [pos, setPos] = useState(50);
  const { before, desktop } = project.images;
  if (!before) return null;
  return (
    <figure className={styles.slider}>
      <div className={styles.sliderStage} style={{ ['--pos' as string]: `${pos}%` }}>
        <Picture image={before} sizes="(max-width: 1600px) 94vw, 1500px" className={styles.fill} draggable={false} />
        <div className={styles.sliderAfter} aria-hidden="true">
          <Picture image={desktop} sizes="(max-width: 1600px) 94vw, 1500px" className={styles.fill} draggable={false} />
        </div>
        <span className={styles.handle} aria-hidden="true">
          <span className={styles.knob}>
            <Arrow direction="right" />
          </span>
        </span>
        <span className={`fl-mono ${styles.tag} ${styles.tagBefore}`}>Before</span>
        <span className={`fl-mono ${styles.tag} ${styles.tagAfter}`}>After</span>
        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          className={styles.range}
          aria-label={`Compare the old and new ${project.client} homepage`}
          aria-valuetext={`${100 - pos}% of the new design visible`}
        />
      </div>
      <figcaption className="fl-mono">Drag to compare — old site left, new site right</figcaption>
    </figure>
  );
};

/** Phones: a simple Before / After toggle on the phone screenshots. */
const CompareToggle: React.FC<{ project: Project }> = ({ project }) => {
  const [after, setAfter] = useState(true);
  const { mobileBefore, mobile } = project.images;
  if (!mobileBefore || !mobile) return null;
  return (
    <figure className={styles.toggle}>
      <div className={styles.toggleButtons} role="group" aria-label="Compare the old and new site">
        <button type="button" aria-pressed={!after} onClick={() => setAfter(false)}>
          Before
        </button>
        <button type="button" aria-pressed={after} onClick={() => setAfter(true)}>
          After
        </button>
      </div>
      <div className={styles.toggleStage}>
        <Picture image={mobileBefore} sizes="78vw" className={`${styles.toggleImg} ${after ? '' : styles.shown}`} />
        <Picture image={mobile} sizes="78vw" className={`${styles.toggleImg} ${after ? styles.shown : ''}`} />
      </div>
    </figure>
  );
};

const Flagship: React.FC<{ project: Project }> = ({ project }) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: stageRef, offset: ['start end', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, 0.45], [reduce ? 1 : 0.9, 1]);
  const radius = useTransform(scrollYProgress, [0, 0.45], [reduce ? 4 : 18, 4]);
  const phoneY = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['18%', '-14%']);

  const facts: [string, string][] = [
    ['Client', project.client],
    ['Industry', project.industry],
    ...(project.location ? [['Location', project.location] as [string, string]] : []),
    ['Year', project.year],
    ['Services', project.services.join(', ')],
    ['Built with', project.stack.join(', ')],
  ];

  return (
    <article className={styles.project} aria-labelledby={`p-${project.slug}`}>
      <header className={styles.projectHead}>
        <p className="fl-mono" data-reveal>
          {project.industry} — {project.location}
        </p>
        <h3 id={`p-${project.slug}`} className={styles.projectTitle} data-reveal style={{ ['--d' as string]: 1 }}>
          {project.title}
        </h3>
        <p className={styles.summary} data-reveal style={{ ['--d' as string]: 2 }}>
          {project.summary}
        </p>
      </header>

      <div ref={stageRef} className={styles.stage}>
        <motion.a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.screen}
          style={{ scale, borderRadius: radius }}
          aria-label={`${project.title} — open the live preview (new tab)`}
        >
          <Picture image={project.images.desktop} sizes="(max-width: 1600px) 96vw, 1560px" />
        </motion.a>
        {project.images.mobile && (
          <motion.div className={styles.phone} style={{ y: phoneY }}>
            <Picture image={project.images.mobile} sizes="(max-width: 760px) 40vw, 300px" />
          </motion.div>
        )}
      </div>

      {project.story && (
        <div className={styles.story}>
          {(
            [
              ['The need', project.story.need],
              ['What I changed', project.story.change],
              ['The result', project.story.result],
            ] as const
          ).map(([label, text], i) => (
            <div key={label} data-reveal style={{ ['--d' as string]: i }}>
              <h4 className="fl-mono">{label}</h4>
              <p>{text}</p>
            </div>
          ))}
        </div>
      )}

      <div className={styles.previewRow} data-reveal>
        {project.url && (
          <MagneticLink href={project.url} target="_blank" rel="noopener noreferrer" className={styles.previewLink}>
            {project.urlLabel ?? 'Visit the website'} <Arrow direction="out" />
            <span className="fl-sr-only">(opens in a new tab)</span>
          </MagneticLink>
        )}
        <p className={styles.previewNote}>
          <span className={`fl-mono ${styles.status}`}>
            {project.status === 'draft' ? 'Draft — hidden in production' : project.publication}
          </span>
          {project.publicationNote}
        </p>
      </div>

      <div className={styles.compare}>
        <CompareSlider project={project} />
        <CompareToggle project={project} />
      </div>

      {project.caseStudy && (
        <details className={styles.case}>
          <summary>
            <span>Full case study</span>
            <span className={styles.plus} aria-hidden="true" />
          </summary>
          <div className={styles.caseBody}>
            <dl className={styles.facts}>
              {facts.map(([k, v]) => (
                <div key={k}>
                  <dt className="fl-mono">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <div className={styles.caseText}>
              {project.caseStudy.map((s) => (
                <section key={s.heading}>
                  <h4>{s.heading}</h4>
                  <p>{s.body}</p>
                </section>
              ))}
            </div>
          </div>
        </details>
      )}
    </article>
  );
};

const Work: React.FC<{ projects: Project[] }> = ({ projects }) => (
  <section id="work" className={`fl-dark ${styles.work}`} aria-labelledby="work-title" data-nav="dark">
    <div className="fl-container">
      <div className={styles.head}>
        <h2 id="work-title" className={styles.title} data-reveal>
          Selected <br />
          work
        </h2>
        <p className={`fl-mono ${styles.headNote}`} data-reveal style={{ ['--d' as string]: 1 }}>
          {projects.length === 1 ? 'Flagship project' : `${projects.length} projects`} — {projects[0]?.year}
        </p>
      </div>
      {projects.map((p) => (
        <Flagship key={p.slug} project={p} />
      ))}
    </div>
  </section>
);

export default Work;
