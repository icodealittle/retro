import type { ReactNode } from "react";
import type { ContentSection } from "../../data/projectData";
import { RatingBars } from "../ui/Metrics";
import styles from "./CaseStudy.module.css";

interface CaseSectionProps {
  id: string;
  number: string;
  label: string;
  section?: ContentSection;
  children?: ReactNode;
}

/** One project-page section, rendered from whatever the data provides. */
export function CaseSection({ id, number, label, section, children }: CaseSectionProps) {
  const headingId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={headingId} className={styles.section}>
      <p className={`mono ${styles.sectionLabel}`}>{number}</p>
      <h2 id={headingId} className={styles.sectionTitle}>
        {label}
      </h2>

      {section && section.paragraphs.length > 0 && (
        <div className={styles.prose}>
          {section.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      )}

      {section?.bullets && section.bullets.length > 0 && (
        <ul className={styles.points}>
          {section.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      )}

      {section?.ratings && section.ratings.length > 0 && (
        <div className={styles.chartBlock}>
          <RatingBars metrics={section.ratings} caption={section.ratingsCaption} />
        </div>
      )}

      {children}
    </section>
  );
}
