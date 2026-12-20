import { usePageMeta } from "../hooks/usePageMeta";
import { documents, person } from "../data/profile";
import { SectionHeading } from "../components/ui/SectionHeading";
import { ContactLinks } from "../components/ui/ContactLinks";
import { Icon } from "../components/ui/Icon";
import styles from "./ContactPage.module.css";

export default function ContactPage() {
  usePageMeta("Contact", "Get in touch with Alex Chea by email, LinkedIn or GitHub, or download the resume and portfolio deck.");

  return (
    <div className={`container ${styles.page}`}>
      <SectionHeading
        level={1}
        eyebrow="Contact"
        title="Let’s talk."
        intro="Email is the quickest way to reach me. You can also find me on LinkedIn and GitHub."
      />

      <div className={`grid-12 ${styles.grid}`}>
        <div className={styles.primary}>
          <a href="mailto:cheasoumeng@gmail.com" className={styles.email}>
            cheasoumeng@gmail.com
            <Icon name="arrow-right" size={28} />
          </a>
          <ContactLinks className={styles.links} />
        </div>

        <aside className={styles.side} aria-label="Availability and documents">
          <div className={styles.block}>
            <h2 className={`mono ${styles.label}`}>Status</h2>
            <p className={styles.status}>
              <span className={styles.dot} aria-hidden="true" />
              {person.availability}
            </p>
            <p className={styles.muted}>{person.location}</p>
          </div>

          <div className={styles.block}>
            <h2 className={`mono ${styles.label}`}>Open to</h2>
            <ul className={styles.roles}>
              {person.openTo.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>

          <div className={styles.block}>
            <h2 className={`mono ${styles.label}`}>Documents</h2>
            <ul className={styles.docs}>
              {Object.values(documents).map((d) => (
                <li key={d.href}>
                  <a href={d.href} target="_blank" rel="noopener noreferrer">
                    <Icon name="download" />
                    {d.label}
                    <span className="mono">PDF</span>
                    <span className="visually-hidden"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
