import { Link } from "react-router-dom";
import type { Project } from "../lib/projects";
import { getPreviewMetrics } from "../lib/projects";
import { categories, kindLabels } from "../data/projectMeta";
import { StatList } from "./ui/Metrics";
import { ResponsiveImage } from "./ui/ResponsiveImage";
import { Icon } from "./ui/Icon";
import styles from "./ProjectPreview.module.css";

type Variant = "feature" | "split" | "row";

interface ProjectPreviewProps {
  project: Project;
  variant?: Variant;
  /** Heading level inside the surrounding section. */
  headingLevel?: 2 | 3;
  /** Flip image and text for asymmetric rhythm. */
  reverse?: boolean;
}

function categoryLabels(project: Project) {
  return project.meta.categories
    .map((id) => categories.find((c) => c.id === id)?.label)
    .filter(Boolean) as string[];
}

// Tones cycle by project number so neighbouring plates differ.
const tones = [styles.toneBrand, styles.toneInk, styles.toneCool, styles.toneSunken, styles.toneWarm];

/** Typographic plate used where no genuine project imagery exists. */
function Plate({ project, compact = false }: { project: Project; compact?: boolean }) {
  const tone = tones[(Number(project.number) - 1) % tones.length];
  return (
    <div
      className={[styles.plate, tone, compact ? styles.plateCompact : ""].join(" ")}
      aria-hidden="true"
    >
      <div className={`mono ${styles.plateTop}`}>
        <span>AC/{project.number}</span>
        <span>{project.meta.categories.map((id) => categories.find((c) => c.id === id)?.short).join(" · ")}</span>
      </div>
      {project.overview.quote && !compact && (
        <p className={styles.plateQuote}>“{project.overview.quote}”</p>
      )}
      <p className={styles.plateName}>{project.name}</p>
    </div>
  );
}

/**
 * One preview structure, three densities. The whole block is
 * clickable through the title link, so there is one tab stop and
 * one accessible name per project.
 */
export function ProjectPreview({
  project,
  variant = "split",
  headingLevel = 3,
  reverse = false,
}: ProjectPreviewProps) {
  const H = headingLevel === 2 ? "h2" : "h3";
  const href = `/project/${project.id}`;

  if (variant === "row") {
    return (
      <article className={styles.row}>
        <span className={`mono ${styles.rowNumber}`}>{project.number}</span>
        <div className={styles.rowMain}>
          <H className={styles.rowTitle}>
            <Link to={href} className={styles.stretched}>
              {project.name}
            </Link>
          </H>
          {project.subtitle && <p className={styles.rowSubtitle}>{project.subtitle}</p>}
        </div>
        <p className={`mono ${styles.rowMeta}`}>{project.meta.domain}</p>
        <p className={styles.rowRole}>{project.role}</p>
        <p className={`mono ${styles.rowYear}`}>{project.year}</p>
        <Icon name="arrow-right" className={styles.rowArrow} />
      </article>
    );
  }

  const metrics = getPreviewMetrics(project, variant === "feature" ? 3 : 2);
  const labels = categoryLabels(project);

  return (
    <article
      className={[styles.preview, styles[variant], reverse ? styles.reverse : ""].join(" ")}
    >
      <div className={styles.media}>
        {project.meta.cover ? (
          <ResponsiveImage
            image={project.meta.cover}
            className={styles.image}
            sizes={variant === "feature" ? "(min-width: 64rem) 55vw, 100vw" : "(min-width: 64rem) 45vw, 100vw"}
          />
        ) : (
          <Plate project={project} compact={variant !== "feature"} />
        )}
      </div>

      <div className={styles.text}>
        <p className={`mono ${styles.meta}`}>
          <span>{project.number}</span>
          <span aria-hidden="true">/</span>
          <span>{project.meta.context || labels[0]}</span>
        </p>

        <H className={styles.title}>
          <Link to={href} className={styles.stretched}>
            {project.name}
            {project.subtitle && <span className={styles.subtitle}>{project.subtitle}</span>}
          </Link>
        </H>

        <dl className={styles.facts}>
          <div>
            <dt className="mono">Role</dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt className="mono">Timeline</dt>
            <dd>{project.year}</dd>
          </div>
          {project.meta.kind && (
            <div>
              <dt className="mono">Type</dt>
              <dd>{kindLabels[project.meta.kind]}</dd>
            </div>
          )}
        </dl>

        <p className={styles.brief}>{project.brief}</p>

        {metrics.length > 0 && <StatList metrics={metrics} className={styles.metrics} />}

        <p className={`mono ${styles.cta}`} aria-hidden="true">
          Read case study <Icon name="arrow-right" size={16} />
        </p>
      </div>
    </article>
  );
}
