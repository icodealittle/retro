import type { Metric } from "../../data/projectData";
import { parseScaledValue } from "../../lib/projects";
import styles from "./Metrics.module.css";

interface StatListProps {
  metrics: Metric[];
  size?: "lg" | "md";
  className?: string;
}

/** Headline numbers. Values and labels come straight from project data. */
export function StatList({ metrics, size = "md", className }: StatListProps) {
  if (!metrics.length) return null;
  return (
    <dl className={[styles.stats, styles[size], className].filter(Boolean).join(" ")}>
      {metrics.map((m) => (
        <div key={m.label} className={styles.stat}>
          <dt className={`mono ${styles.statLabel}`}>{m.label}</dt>
          <dd className={`${styles.statValue} ${/\d/.test(m.value) ? "" : styles.statText}`}>
            {m.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

interface RatingBarsProps {
  metrics: Metric[];
  caption?: string;
}

/**
 * Horizontal bars on a true-zero scale for ratings ("4.7/5") and
 * shares ("80%"). Single series, so one colour and direct value labels;
 * the underlying table is the accessible view.
 */
export function RatingBars({ metrics, caption }: RatingBarsProps) {
  const rows = metrics
    .map((m) => ({ ...m, scaled: parseScaledValue(m.value) }))
    .filter((m) => m.scaled);
  if (!rows.length) return null;

  return (
    <figure className={styles.chart}>
      <table className={styles.table}>
        {caption && <caption className={`mono ${styles.caption}`}>{caption}</caption>}
        <thead className="visually-hidden">
          <tr>
            <th scope="col">Measure</th>
            <th scope="col">Result</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => {
            const pct = Math.min(100, (r.scaled!.value / r.scaled!.max) * 100);
            return (
              <tr key={r.label} className={styles.row}>
                <th scope="row" className={styles.rowLabel}>
                  {r.label}
                </th>
                <td className={styles.rowValue}>
                  <span className={styles.track} aria-hidden="true">
                    <span className={styles.bar} style={{ width: `${pct}%` }} />
                  </span>
                  <span className={`mono ${styles.value}`}>{r.value}</span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </figure>
  );
}
