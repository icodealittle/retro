import { useRef } from "react";
import styles from "./CaseStudy.module.css";

export interface TocItem {
  id: string;
  label: string;
}

interface TableOfContentsProps {
  items: TocItem[];
  active?: string;
}

function TocList({ items, active, onNavigate }: TableOfContentsProps & { onNavigate?: () => void }) {
  return (
    <ol className={styles.tocList}>
      {items.map((item, i) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            className={`${styles.tocLink} ${active === item.id ? styles.tocActive : ""}`}
            aria-current={active === item.id ? "location" : undefined}
            onClick={onNavigate}
          >
            <span className="mono">{String(i + 1).padStart(2, "0")}</span>
            {item.label}
          </a>
        </li>
      ))}
    </ol>
  );
}

/** Sticky contents on desktop; a native disclosure on small screens. */
export function TableOfContents({ items, active }: TableOfContentsProps) {
  const detailsRef = useRef<HTMLDetailsElement>(null);
  return (
    <>
      <nav aria-label="Case study sections" className={styles.tocDesktop}>
        <p className={`mono ${styles.tocHeading}`}>Contents</p>
        <TocList items={items} active={active} />
      </nav>
      <details ref={detailsRef} className={styles.tocMobile}>
        <summary className={styles.tocSummary}>
          <span className="mono">On this page</span>
          <span className={styles.tocCount}>{items.length} sections</span>
        </summary>
        <nav aria-label="Case study sections">
          <TocList
            items={items}
            active={active}
            onNavigate={() => detailsRef.current?.removeAttribute("open")}
          />
        </nav>
      </details>
    </>
  );
}
