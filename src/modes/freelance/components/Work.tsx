import React, { useState } from 'react';
import { Arrow, Picture } from './Bits';
import type { Project } from '../data/projects';
import styles from './Work.module.css';

const BeforeAfter: React.FC<{ project: Project }> = ({ project }) => {
  const [pos, setPos] = useState(50);
  const { before, desktop } = project.images;
  if (!before) return null;

  return (
    <figure className={styles.compare}>
      <div className={styles.compareStage} style={{ ['--pos' as string]: `${pos}%` }}>
        <Picture image={before} sizes="(max-width: 860px) 100vw, 70vw" className={styles.compareImg} />
        <div className={styles.compareAfter} aria-hidden="true">
          <Picture image={desktop} sizes="(max-width: 860px) 100vw, 70vw" className={styles.compareImg} />
        </div>
        <span className={styles.compareHandle} aria-hidden="true">
          <span>‹ ›</span>
        </span>
        <span className={`${styles.compareTag} ${styles.tagAfter}`}>After</span>
        <span className={`${styles.compareTag} ${styles.tagBefore}`}>Before</span>
        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          className={styles.compareRange}
          aria-label={`Compare the old and new ${project.client} websites`}
          aria-valuetext={`${pos}% new design`}
        />
      </div>
      <figcaption className={styles.compareCaption}>Before &amp; after — drag to compare</figcaption>
    </figure>
  );
};

const ProjectShowcase: React.FC<{ project: Project; index: number }> = ({ project, index }) => {
  const meta: [string, React.ReactNode][] = [
    ['Client', project.client],
    ['Industry', project.industry],
    ...(project.location ? [['Location', project.location] as [string, React.ReactNode]] : []),
    ['Year', project.year],
    ['Services', project.services.join(', ')],
    ['Built with', project.stack.join(', ')],
  ];

  return (
    <article className={styles.project} aria-labelledby={`project-${project.slug}`}>
      <header className={styles.projectHead} data-reveal>
        <span className={styles.projectIndex}>{String(index + 1).padStart(2, '0')}</span>
        <h3 id={`project-${project.slug}`} className={styles.projectTitle}>
          {project.title}
        </h3>
        <span className={styles.status}>
          {project.status === 'draft' ? 'Draft — hidden in production' : project.publication}
        </span>
      </header>

      <div className={styles.media}>
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.desktopShot}
          data-reveal="image"
          aria-label={`${project.urlLabel ?? 'Visit'} — ${project.title} (opens in a new tab)`}
          tabIndex={project.url ? 0 : -1}
        >
          <Picture image={project.images.desktop} sizes="(max-width: 860px) 100vw, 72vw" />
        </a>
        {project.images.mobile && (
          <div className={styles.phone} data-reveal style={{ ['--d' as string]: 3 }}>
            <Picture image={project.images.mobile} sizes="(max-width: 860px) 42vw, 18vw" />
          </div>
        )}
      </div>

      <div className={styles.body}>
        <p className={styles.summary} data-reveal>
          {project.summary}
        </p>

        <dl className={styles.meta} data-reveal style={{ ['--d' as string]: 1 }}>
          {meta.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>

        {project.url && (
          <a href={project.url} target="_blank" rel="noopener noreferrer" className={styles.visit}>
            <span className="fl-link fl-link--always">{project.urlLabel ?? 'Visit the website'}</span>
            <Arrow direction="out" />
            <span className="fl-sr-only">(opens in a new tab)</span>
          </a>
        )}
      </div>

      <BeforeAfter project={project} />

      {project.caseStudy && (
        <details className={styles.case}>
          <summary>
            <span>Read the case study</span>
            <span className={styles.plus} aria-hidden="true" />
          </summary>
          <div className={styles.caseBody}>
            {project.caseStudy.map((s) => (
              <section key={s.heading}>
                <h4>{s.heading}</h4>
                <p>{s.body}</p>
              </section>
            ))}
          </div>
        </details>
      )}
    </article>
  );
};

const Work: React.FC<{ projects: Project[] }> = ({ projects }) => (
  <section id="work" className={styles.work} aria-labelledby="work-title">
    <div className="fl-container">
      <div className={styles.head}>
        <span className="fl-label" data-reveal>
          <b>(01)</b> Selected work
        </span>
        <h2 id="work-title" className="fl-h2" data-reveal style={{ ['--d' as string]: 1 }}>
          Recent <span className="fl-em">projects</span>
        </h2>
      </div>
      {projects.map((p, i) => (
        <ProjectShowcase key={p.slug} project={p} index={i} />
      ))}
    </div>
  </section>
);

export default Work;
