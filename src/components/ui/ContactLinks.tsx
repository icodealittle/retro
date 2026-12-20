import { contactLinks } from "../../data/profile";
import { Icon } from "./Icon";
import styles from "./ContactLinks.module.css";

interface ContactLinksProps {
  layout?: "list" | "inline";
  className?: string;
}

/** Email, LinkedIn and GitHub from profile data. */
export function ContactLinks({ layout = "list", className }: ContactLinksProps) {
  return (
    <ul className={[styles.links, styles[layout], className].filter(Boolean).join(" ")}>
      {contactLinks.map((link) => {
        const external = !link.href.startsWith("mailto:");
        return (
          <li key={link.id}>
            <a
              href={link.href}
              className={styles.link}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              <Icon name={link.id === "email" ? "mail" : link.id} size={20} />
              <span className={`mono ${styles.label}`}>{link.label}</span>
              <span className={styles.display}>{link.display}</span>
              {external && <span className="visually-hidden"> (opens in a new tab)</span>}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
