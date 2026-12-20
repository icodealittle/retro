import { Link } from "react-router-dom";
import type { Project } from "../lib/projects";
import { disciplineLabel } from "../lib/projects";
import { disciplines } from "../data/projectData";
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
        <span>
          {project.disciplines
            .slice(0, 3)
            .map((id) => disciplines.find((c) => c.id === id)?.short)
            .join(" · ")}
        </span>
      </div>
      {!compact && project.metrics[0] && (
        <p className={styles.plateStat}>
          <span>{project.metrics[0].value}</span>
          <span className="mono">{project.metrics[0].label}</span>
        </p>
      )}
      <p className={styles.plateName}>{project.name}</p>
    </div>
  );
}

/**
 * One preview structure at three densities. The whole block is
 * clickable through the title link: one tab stop, one accessible name.
 */
export function ProjectPreview({
  project,
  variant = "split",
  headingLevel = 3,
  reverse = false,
}: ProjectPreviewProps) {
  const H = headingLevel === 2 ? "h2" : "h3";
  const href = `/project/${project.id}`;
  const category = disciplineLabel(project.disciplines[0]);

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
        <p className={`mono ${styles.rowMeta}`}>{category}</p>
        <p className={styles.rowRole}>{project.role}</p>
        <p className={`mono ${styles.rowYear}`}>{project.timeline}</p>
        <Icon name="arrow-right" className={styles.rowArrow} />
      </article>
    );
  }

  const metrics = project.metrics.slice(0, 2);

  return (
    <article
      className={[styles.preview, styles[variant], reverse ? styles.reverse : ""].join(" ")}
    >
      <div className={styles.media}>
        {project.cover ? (
          <ResponsiveImage
            image={project.cover}
            className={styles.image}
            sizes={variant === "feature" ? "(min-width: 64rem) 55vw, 100vw" : "(min-width: 64rem) 45vw, 100vw"}
          />
        ) : (
          <Plate project={project} compact={variant !== "feature"} />
        )}
      </div>

      <div className={styles.text}>
        <p className={`mono ${styles.meta}`}>
          <span>{category}</span>
          {project.organization && (
            <>
              <span aria-hidden="true">/</span>
              <span>{project.organization.split(" · ")[0]}</span>
            </>
          )}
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
            <dd>{project.timeline}</dd>
          </div>
        </dl>

        <p className={styles.brief}>{project.description}</p>

        {metrics.length > 0 && <StatList metrics={metrics} className={styles.metrics} />}

        <p className={`mono ${styles.cta}`} aria-hidden="true">
          View project <Icon name="arrow-right" size={16} />
        </p>
      </div>
    </article>
  );
}
