import { Link } from "react-router-dom";
import { primaryNav } from "../../data/navigation";
import { documents, person } from "../../data/profile";
import { ContactLinks } from "../ui/ContactLinks";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer}>
      <div className={`container grid-12 ${styles.inner}`}>
        <div className={styles.sign}>
          <p className={styles.motto}>
            Human-centered thinking.
            <br />
            Technical execution.
            <br />
            Meaningful impact.
          </p>
          <p className={`mono ${styles.location}`}>{person.location}</p>
        </div>

        <nav aria-label="Footer" className={styles.nav}>
          <p className={`mono ${styles.heading}`}>Index</p>
          <ul>
            {primaryNav
              .filter((i) => !i.external)
              .map((i) => (
                <li key={i.to}>
                  <Link to={i.to}>{i.label}</Link>
                </li>
              ))}
          </ul>
        </nav>

        <div className={styles.docs}>
          <p className={`mono ${styles.heading}`}>Documents</p>
          <ul>
            {Object.values(documents).map((d) => (
              <li key={d.href}>
                <a href={d.href} target="_blank" rel="noopener noreferrer">
                  {d.label}
                  <span className="visually-hidden"> (PDF, opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.contact}>
          <p className={`mono ${styles.heading}`}>Elsewhere</p>
          <ContactLinks layout="inline" />
        </div>

        <p className={`mono ${styles.colophon}`}>
          <span>© {year} Alex Chea</span>
          <span>Set in Space Grotesk, Inter &amp; IBM Plex Mono</span>
          <span>AlexOS 95 → v2 · React + TypeScript</span>
        </p>
      </div>
    </footer>
  );
}
