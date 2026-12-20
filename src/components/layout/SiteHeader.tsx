import { useEffect, useId, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { primaryNav, type NavItem } from "../../data/navigation";
import { useTheme } from "../../hooks/useTheme";
import { Icon } from "../ui/Icon";
import styles from "./SiteHeader.module.css";

function isActive(item: NavItem, pathname: string) {
  if (item.to === "/") return pathname === "/";
  return pathname.startsWith(item.to) || (item.match ?? []).some((m) => pathname.startsWith(m));
}

function NavLinks({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  return (
    <ul className={styles.list}>
      {primaryNav.map((item) => (
        <li key={item.label}>
          {item.external ? (
            <a
              href={item.to}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
              onClick={onNavigate}
            >
              {item.label}
              <Icon name="arrow-up-right" size={14} />
              <span className="visually-hidden"> (PDF, opens in a new tab)</span>
            </a>
          ) : (
            <NavLink
              to={item.to}
              end={item.to === "/"}
              className={() => `${styles.link} ${isActive(item, pathname) ? styles.active : ""}`}
              aria-current={isActive(item, pathname) ? "page" : undefined}
              onClick={onNavigate}
            >
              {item.label}
            </NavLink>
          )}
        </li>
      ))}
    </ul>
  );
}

export function SiteHeader() {
  const { pathname } = useLocation();
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Close the mobile menu on navigation and on Escape.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const themeLabel = theme === "dark" ? "Switch to light theme" : "Switch to dark theme";

  return (
    <header className={styles.header}>
      <div className={`container ${styles.bar}`}>
        <Link to="/" className={styles.brand} aria-label="Alex Chea, home">
          <span className={styles.mark} aria-hidden="true">AC</span>
          <span className={styles.name}>Alex Chea</span>
          <span className={`mono ${styles.version}`} aria-hidden="true">OS/95→26</span>
        </Link>

        <nav aria-label="Primary" className={styles.desktopNav}>
          <NavLinks pathname={pathname} />
        </nav>

        <div className={styles.tools}>
          <button
            type="button"
            className={styles.iconButton}
            onClick={toggle}
            aria-label={themeLabel}
            title={themeLabel}
          >
            <Icon name={theme === "dark" ? "sun" : "moon"} />
          </button>
          <button
            ref={buttonRef}
            type="button"
            className={`${styles.iconButton} ${styles.menuButton}`}
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((o) => !o)}
          >
            <Icon name={open ? "close" : "menu"} />
            <span className="visually-hidden">Menu</span>
          </button>
        </div>
      </div>

      <nav
        id={menuId}
        aria-label="Primary"
        className={`${styles.mobileNav} ${open ? styles.mobileOpen : ""}`}
        hidden={!open}
      >
        <div className="container">
          <NavLinks pathname={pathname} onNavigate={() => setOpen(false)} />
        </div>
      </nav>
    </header>
  );
}
