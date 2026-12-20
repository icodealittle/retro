import type { ReactNode } from "react";
import styles from "./SectionHeading.module.css";

interface SectionHeadingProps {
  /** Mono label, e.g. "02 — Selected work". */
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  action?: ReactNode;
  id?: string;
  /** Heading level; pages own the single h1. */
  level?: 1 | 2;
}

/** Swiss-grid section header: index in the margin, title on the grid. */
export function SectionHeading({ eyebrow, title, intro, action, id, level = 2 }: SectionHeadingProps) {
  const H = level === 1 ? "h1" : "h2";
  return (
    <header className={`grid-12 ${styles.heading}`}>
      <p className={`mono ${styles.eyebrow}`}>{eyebrow}</p>
      <div className={styles.body}>
        <H id={id} className={level === 1 ? styles.titleLarge : styles.title}>
          {title}
        </H>
        {intro && <div className={styles.intro}>{intro}</div>}
      </div>
      {action && <div className={styles.action}>{action}</div>}
    </header>
  );
}
