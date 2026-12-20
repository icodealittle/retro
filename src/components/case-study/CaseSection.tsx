import type { ResolvedSection } from "../../lib/projects";
import { parseRatingList, parseScaledValue } from "../../lib/projects";
import { RatingBars, StatList } from "../ui/Metrics";
import styles from "./CaseStudy.module.css";

interface CaseSectionProps {
  item: ResolvedSection;
  number: string;
  /** Paragraph indexes already shown elsewhere (e.g. the contribution callout). */
  skipParagraphs?: number[];
}

/** One long-form case-study section, rendered from whatever the data provides. */
export function CaseSection({ item, number, skipParagraphs = [] }: CaseSectionProps) {
  const { key, label, section } = item;
  const headingId = `${key}-title`;
  const paragraphs = section.content.filter((_, i) => !skipParagraphs.includes(i));
  const metrics = section.metrics ?? [];
  const scaled = metrics.filter((m) => parseScaledValue(m.value));
  const plain = metrics.filter((m) => !parseScaledValue(m.value));

  return (
    <section id={key} aria-labelledby={headingId} className={styles.section}>
      <p className={`mono ${styles.sectionLabel}`}>
        {number} · {label}
      </p>
      <h2 id={headingId} className={styles.sectionTitle}>
        {section.title || label}
      </h2>

      {section.quote && (
        <blockquote className={styles.pullQuote}>
          <p>{section.quote}</p>
        </blockquote>
      )}

      {paragraphs.length > 0 && (
        <div className={styles.prose}>
          {paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      )}

      {section.subsections && section.subsections.length > 0 && (
        <div className={styles.subsections}>
          {section.subsections.map((sub) => {
            const ratings = parseRatingList(sub.points);
            return (
              <div
                key={sub.heading}
                className={`${styles.subsection} ${ratings ? styles.subsectionWide : ""}`}
              >
                <h3 className={styles.subsectionTitle}>{sub.heading}</h3>
                {ratings ? (
                  <RatingBars metrics={ratings} caption="Participant ratings, scale 0–5" />
                ) : (
                  <ul className={styles.points}>
                    {sub.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      )}

      {metrics.length > 0 && (
        <div className={styles.evidence}>
          <p className={`mono ${styles.evidenceLabel}`}>Evidence</p>
          {plain.length > 0 && <StatList metrics={plain} />}
          {scaled.length > 0 && <RatingBars metrics={scaled} />}
        </div>
      )}
    </section>
  );
}
