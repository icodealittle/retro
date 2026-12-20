import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Icon, type IconName } from "./Icon";
import styles from "./Button.module.css";

type Variant = "primary" | "secondary" | "text";

interface ButtonLinkProps {
  to: string;
  children: ReactNode;
  variant?: Variant;
  icon?: IconName;
  /** Opens in a new tab with an accessible "(opens in new tab)" hint. */
  external?: boolean;
  className?: string;
}

/** A link styled as a button. Internal paths use the router. */
export function ButtonLink({
  to,
  children,
  variant = "primary",
  icon,
  external,
  className,
}: ButtonLinkProps) {
  const cls = [styles.button, styles[variant], className].filter(Boolean).join(" ");
  const content = (
    <>
      <span>{children}</span>
      {icon && <Icon name={icon} size={18} className={styles.icon} />}
    </>
  );

  if (external || /^(https?:|mailto:)/.test(to) || to.endsWith(".pdf")) {
    const newTab = !to.startsWith("mailto:");
    return (
      <a
        className={cls}
        href={to}
        {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {content}
        {newTab && <span className="visually-hidden"> (opens in a new tab)</span>}
      </a>
    );
  }

  return (
    <Link className={cls} to={to}>
      {content}
    </Link>
  );
}
