import { Link } from "react-router-dom";
import { usePageMeta } from "../hooks/usePageMeta";
import { getLabProjects } from "../lib/projects";
import { kindLabels } from "../data/projectData";
import { SectionHeading } from "../components/ui/SectionHeading";
import { Icon } from "../components/ui/Icon";
import styles from "./LabPage.module.css";

/** Earlier versions of this portfolio, with their public sources. */
const iterations = [
  {
    version: "v2",
    name: "Editorial studio",
    note: "This site. React, TypeScript and CSS Modules, rebuilt around evidence-led case studies.",
    href: "https://github.com/icodealittle/retro",
    linkLabel: "Source",
  },
  {
    version: "v1",
    name: "AlexOS 95",
    note: "A Windows 95 desktop metaphor: projects as applications, case studies in windows, a START menu and taskbar.",
    to: "/project/alexos95",
    linkLabel: "Case study",
  },
  {
    version: "v0",
    name: "New Site Construction",
    note: "The original developer-centric portfolio. Feedback from 10 UX professionals showed it did not make my research-to-design work clear.",
    href: "https://github.com/icodealittle/New_Site_Construction",
    linkLabel: "Source",
  },
];

export default function LabPage() {
  usePageMeta(
    "Lab",
    "Experiments, prototypes, cognitive psychology studies and earlier portfolio iterations by Alex Chea.",
  );
  const items = getLabProjects();

  return (
    <div className={`container ${styles.page}`}>
      <SectionHeading
        level={1}
        eyebrow="Lab — Experiments & explorations"
        title="Lab"
        intro="Smaller studies, working prototypes and earlier versions of this site. Less polished, more curious."
      />

      <section className={styles.terminal} aria-labelledby="lab-dir">
        <div className={styles.termBar} aria-hidden="true">
          <span>ALEXOS 95 — LAB</span>
          <span>{String(items.length).padStart(2, "0")} ENTRIES</span>
        </div>
        <h2 id="lab-dir" className={`mono ${styles.prompt}`}>
          <span aria-hidden="true">C:\ALEX\LAB&gt;</span> dir /experiments
          <span className={styles.cursor} aria-hidden="true" />
        </h2>

        <ol className={styles.listing}>
          {items.map((p) => {
            const doc = p.resources.find((r) => r.type === "paper" || r.type === "code") ?? p.resources[0];
            return (
              <li key={p.id} className={styles.entry}>
                <span className={`mono ${styles.file}`}>{p.id.toUpperCase().replace(/-/g, "_")}</span>
                <div className={styles.entryMain}>
                  <h3 className={styles.entryTitle}>
                    <Link to={`/project/${p.id}`}>{p.name}</Link>
                  </h3>
                  <p className={styles.entryBrief}>{p.description}</p>
                </div>
                <dl className={`mono ${styles.entryMeta}`}>
                  <div>
                    <dt>Type</dt>
                    <dd>{kindLabels[p.kind]}</dd>
                  </div>
                  <div>
                    <dt>Date</dt>
                    <dd>{p.timeline}</dd>
                  </div>
                  {doc && (
                    <div>
                      <dt>File</dt>
                      <dd>
                        <a href={doc.href} target="_blank" rel="noopener noreferrer">
                          {doc.type === "code" ? "Source" : doc.type === "paper" ? "Paper" : "Document"}
                          <Icon name="arrow-up-right" size={14} />
                          <span className="visually-hidden"> for {p.name} (opens in a new tab)</span>
                        </a>
                      </dd>
                    </div>
                  )}
                </dl>
              </li>
            );
          })}
        </ol>
      </section>

      <section className={styles.section} aria-labelledby="iterations-title">
        <SectionHeading
          id="iterations-title"
          eyebrow="Changelog"
          title="Previous iterations"
          intro="Each version of this portfolio was a design project of its own."
        />
        <ol className={styles.iterations}>
          {iterations.map((it) => (
            <li key={it.version} className={styles.iteration}>
              <span className={`mono ${styles.version}`}>{it.version}</span>
              <div>
                <h3 className={styles.iterName}>{it.name}</h3>
                <p className={styles.iterNote}>{it.note}</p>
              </div>
              {it.to ? (
                <Link to={it.to} className={styles.iterLink}>
                  {it.linkLabel} <Icon name="arrow-right" size={16} />
                  <span className="visually-hidden">: {it.name}</span>
                </Link>
              ) : (
                <a href={it.href} target="_blank" rel="noopener noreferrer" className={styles.iterLink}>
                  {it.linkLabel} <Icon name="arrow-up-right" size={16} />
                  <span className="visually-hidden">: {it.name} on GitHub (opens in a new tab)</span>
                </a>
              )}
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
