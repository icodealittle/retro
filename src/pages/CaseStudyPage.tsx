import { Link, useParams } from "react-router-dom";
import { usePageMeta } from "../hooks/usePageMeta";
import { useActiveSection } from "../hooks/useActiveSection";
import {
  SECTION_ORDER,
  disciplineLabel,
  getAdjacentProjects,
  getProject,
  hasContent,
  type Project,
} from "../lib/projects";
import { kindLabels } from "../data/projectData";
import { CaseSection } from "../components/case-study/CaseSection";
import { TableOfContents, type TocItem } from "../components/case-study/TableOfContents";
import { Gallery } from "../components/case-study/Gallery";
import { StatList } from "../components/ui/Metrics";
import { ResponsiveImage } from "../components/ui/ResponsiveImage";
import { ButtonLink } from "../components/ui/Button";
import { Icon } from "../components/ui/Icon";
import NotFoundPage from "./NotFoundPage";
import styles from "../components/case-study/CaseStudy.module.css";

export default function CaseStudyPage() {
  const { id } = useParams<{ id: string }>();
  const project = getProject(id);
  if (!project) return <NotFoundPage what="project" />;
  // Keyed so per-project hooks reset when moving between projects.
  return <ProjectPage key={project.id} project={project} />;
}

const resourceKind: Record<string, string> = {
  report: "Report",
  presentation: "Slides",
  "case-study": "Case study",
  paper: "Paper",
  prototype: "Prototype",
  code: "Code",
  figma: "Figma",
  document: "Docs",
  video: "Video",
};

function ProjectPage({ project }: { project: Project }) {
  usePageMeta(project.name, project.description);

  const sections = SECTION_ORDER.filter((s) => hasContent(project[s.key]));
  const hasGallery = Boolean(project.gallery && project.gallery.length > 1);
  const hasResources = project.resources.length > 0 || Boolean(project.restrictedNote);
  const { previous, next } = getAdjacentProjects(project.id);

  const toc: TocItem[] = [
    { id: "summary", label: "Summary" },
    { id: "highlights", label: "Highlights" },
    ...sections.map((s) => ({ id: s.key, label: s.label })),
    ...(hasGallery ? [{ id: "artifacts", label: "Artifacts" }] : []),
    ...(hasResources ? [{ id: "resources", label: "Project Resources" }] : []),
  ];
  const active = useActiveSection(toc.map((t) => t.id));
  const num = (key: string) => String(toc.findIndex((t) => t.id === key) + 1).padStart(2, "0");

  const teamLabel =
    project.team ?? (project.collaboration === "individual" ? "Individual project" : undefined);

  return (
    <article className={styles.page}>
      {/* --------------------------------------- Project overview */}
      <header className={`container ${styles.header}`}>
        <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
          <ol>
            <li>
              <Link to="/portfolio">
                <Icon name="arrow-left" size={16} /> Work
              </Link>
            </li>
            <li aria-current="page" className="mono">
              Project {project.number}
            </li>
          </ol>
        </nav>

        <div className={`grid-12 ${styles.headerGrid}`}>
          <div className={styles.titleBlock}>
            <p className={`mono ${styles.context}`}>{kindLabels[project.kind]}</p>
            <h1 className={styles.title}>{project.name}</h1>
            {project.subtitle && <p className={styles.subtitle}>{project.subtitle}</p>}
          </div>

          <dl className={styles.facts} aria-label="Project overview">
            <div>
              <dt className="mono">My role</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt className="mono">Timeline</dt>
              <dd>{project.timeline}</dd>
            </div>
            {project.organization && (
              <div className={styles.factsWide}>
                <dt className="mono">Organization</dt>
                <dd>{project.organization}</dd>
              </div>
            )}
            {teamLabel && (
              <div>
                <dt className="mono">Team</dt>
                <dd>{teamLabel}</dd>
              </div>
            )}
            <div>
              <dt className="mono">Disciplines</dt>
              <dd>{project.disciplines.map(disciplineLabel).join(", ")}</dd>
            </div>
            {project.tools && project.tools.length > 0 && (
              <div className={styles.factsWide}>
                <dt className="mono">Tools</dt>
                <dd>{project.tools.join(", ")}</dd>
              </div>
            )}
          </dl>
        </div>

        {project.resources.length > 0 && (
          <div className={styles.headerLinks}>
            {project.resources.slice(0, 2).map((r, i) => (
              <ButtonLink
                key={r.href}
                to={r.href}
                external
                variant={i === 0 ? "primary" : "secondary"}
                icon="arrow-up-right"
              >
                {r.label}
              </ButtonLink>
            ))}
          </div>
        )}
      </header>

      {project.metrics.length > 0 && (
        <section className={styles.glance} aria-label="Key results">
          <div className="container">
            <StatList metrics={project.metrics} size="lg" />
          </div>
        </section>
      )}

      {project.cover && (
        <figure className={`container ${styles.cover}`}>
          <ResponsiveImage image={project.cover} priority sizes="(min-width: 85rem) 1280px, 100vw" />
          {project.cover.caption && <figcaption className="mono">{project.cover.caption}</figcaption>}
        </figure>
      )}

      {/* ------------------------------------------------- Body */}
      <div className={`container grid-12 ${styles.body}`}>
        <aside className={styles.tocColumn}>
          <TableOfContents items={toc} active={active} />
        </aside>

        <div className={styles.content}>
          <CaseSection id="summary" number={num("summary")} label="Project Summary">
            <p className={styles.summary}>{project.summary}</p>
            {project.contribution && (
              <aside className={styles.contribution} aria-label="My contribution">
                <p className={`mono ${styles.contributionLabel}`}>
                  My contribution
                  {project.collaboration === "team" && <span> · within a team</span>}
                </p>
                <p>{project.contribution}</p>
              </aside>
            )}
          </CaseSection>

          <CaseSection id="highlights" number={num("highlights")} label="Project Highlights">
            <ol className={styles.highlights}>
              {project.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ol>
          </CaseSection>

          {sections.map((s) => (
            <CaseSection key={s.key} id={s.key} number={num(s.key)} label={s.label} section={project[s.key]} />
          ))}

          {hasGallery && (
            <CaseSection
              id="artifacts"
              number={num("artifacts")}
              label={project.galleryTitle ?? "Project artifacts"}
            >
              <Gallery images={project.gallery!.slice(1)} />
            </CaseSection>
          )}

          {hasResources && (
            <CaseSection id="resources" number={num("resources")} label="Project Resources">
              {project.restrictedNote && (
                <p className={styles.restricted}>
                  <Icon name="lock" size={18} />
                  {project.restrictedNote}
                </p>
              )}
              {project.resources.length > 0 && (
                <ul className={styles.materials}>
                  {project.resources.map((r) => (
                    <li key={r.href}>
                      <a href={r.href} target="_blank" rel="noopener noreferrer">
                        <span className="mono">{resourceKind[r.type]}</span>
                        <span>{r.label}</span>
                        <Icon name="arrow-up-right" />
                        <span className="visually-hidden"> (opens in a new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </CaseSection>
          )}
        </div>
      </div>

      {/* --------------------------------------- Prev / next */}
      <nav aria-label="More projects" className={`container ${styles.pager}`}>
        {previous ? (
          <Link to={`/project/${previous.id}`} className={styles.pagerLink}>
            <span className="mono">
              <Icon name="arrow-left" size={16} /> Newer · {previous.number}
            </span>
            <span className={styles.pagerTitle}>{previous.name}</span>
          </Link>
        ) : (
          <span />
        )}
        <Link to="/portfolio" className={`mono ${styles.pagerIndex}`}>
          All projects
        </Link>
        {next ? (
          <Link to={`/project/${next.id}`} className={`${styles.pagerLink} ${styles.pagerNext}`}>
            <span className="mono">
              Older · {next.number} <Icon name="arrow-right" size={16} />
            </span>
            <span className={styles.pagerTitle}>{next.name}</span>
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </article>
  );
}
