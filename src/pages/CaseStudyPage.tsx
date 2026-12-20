import { Link, useParams } from "react-router-dom";
import { usePageMeta } from "../hooks/usePageMeta";
import { useActiveSection } from "../hooks/useActiveSection";
import {
  getAdjacentProjects,
  getAllMetrics,
  getProject,
  getResourceLinks,
  getSections,
  type Project,
} from "../lib/projects";
import { categories, kindLabels } from "../data/projectMeta";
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
  if (!project) return <NotFoundPage what="case study" />;
  // Keyed so per-project hooks reset when moving between case studies.
  return <CaseStudy key={project.id} project={project} />;
}

function CaseStudy({ project }: { project: Project }) {
  usePageMeta(project.name, project.brief);

  const sections = getSections(project);
  const links = getResourceLinks(project);
  const metrics = getAllMetrics(project);
  const { meta } = project;
  const { previous, next } = getAdjacentProjects(project.id);

  const roleParagraph =
    meta.roleParagraph !== undefined ? project.overview.content[meta.roleParagraph] : undefined;

  // Outcome, artifacts and materials keep the narrative's end in place.
  const outcomeIndex = sections.findIndex((s) => s.key === "outcome");
  const beforeOutcome = outcomeIndex === -1 ? sections : sections.slice(0, outcomeIndex);
  const fromOutcome = outcomeIndex === -1 ? [] : sections.slice(outcomeIndex);
  // Contents follow the body order: sections, artifacts before the outcome, materials last.
  const toc: TocItem[] = [
    ...beforeOutcome.map((s) => ({ id: s.key, label: s.label })),
    ...(meta.gallery?.length ? [{ id: "artifacts", label: "Artifacts" }] : []),
    ...fromOutcome.map((s) => ({ id: s.key, label: s.label })),
    ...(links.length || meta.restrictedNote ? [{ id: "materials", label: "Materials" }] : []),
  ];
  const active = useActiveSection(toc.map((t) => t.id));

  const categoryLabels = meta.categories
    .map((c) => categories.find((x) => x.id === c)?.label)
    .filter(Boolean)
    .join(", ");

  const numberFor = (key: string) => String(toc.findIndex((t) => t.id === key) + 1).padStart(2, "0");

  return (
    <article className={styles.page}>
      {/* ------------------------------------------------ Header */}
      <header className={`container ${styles.header}`}>
        <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
          <ol>
            <li>
              <Link to="/portfolio">
                <Icon name="arrow-left" size={16} /> Work
              </Link>
            </li>
            <li aria-current="page" className="mono">
              Case study {project.number}
            </li>
          </ol>
        </nav>

        <div className={`grid-12 ${styles.headerGrid}`}>
          <div className={styles.titleBlock}>
            <p className={`mono ${styles.context}`}>{meta.context || meta.domain}</p>
            <h1 className={styles.title}>{project.name}</h1>
            {project.subtitle && <p className={styles.subtitle}>{project.subtitle}</p>}
            <p className={styles.summary}>{project.brief}</p>
          </div>

          <dl className={styles.facts}>
            <div>
              <dt className="mono">My role</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt className="mono">Timeline</dt>
              <dd>{project.year}</dd>
            </div>
            {meta.collaboration && (
              <div>
                <dt className="mono">Team</dt>
                <dd>{meta.collaboration === "team" ? "Team project" : "Individual project"}</dd>
              </div>
            )}
            {meta.kind && (
              <div>
                <dt className="mono">Type</dt>
                <dd>{kindLabels[meta.kind]}</dd>
              </div>
            )}
            {categoryLabels && (
              <div>
                <dt className="mono">Disciplines</dt>
                <dd>{categoryLabels}</dd>
              </div>
            )}
            {project.techStack && project.techStack.length > 0 && (
              <div>
                <dt className="mono">Built with</dt>
                <dd>{project.techStack.join(", ")}</dd>
              </div>
            )}
            <div className={styles.factsWide}>
              <dt className="mono">Themes</dt>
              <dd>
                <ul className={styles.tags}>
                  {project.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </div>

        {links.length > 0 && (
          <div className={styles.headerLinks}>
            {links.map((l, i) => (
              <ButtonLink
                key={l.href}
                to={l.href}
                external
                variant={i === 0 ? "primary" : "secondary"}
                icon="arrow-up-right"
              >
                {l.label}
              </ButtonLink>
            ))}
          </div>
        )}
      </header>

      {/* ------------------------------------------ At a glance */}
      {metrics.length > 0 && (
        <section className={styles.glance} aria-labelledby="glance-title">
          <div className="container">
            <h2 id="glance-title" className={`mono ${styles.glanceLabel}`}>
              At a glance
            </h2>
            <StatList metrics={metrics.slice(0, 6)} size="lg" />
          </div>
        </section>
      )}

      {meta.cover && (
        <figure className={`container ${styles.cover}`}>
          <ResponsiveImage image={meta.cover} priority sizes="(min-width: 85rem) 1280px, 100vw" />
          {meta.cover.caption && <figcaption className="mono">{meta.cover.caption}</figcaption>}
        </figure>
      )}

      {/* ------------------------------------------------- Body */}
      <div className={`container grid-12 ${styles.body}`}>
        <aside className={styles.tocColumn}>
          <TableOfContents items={toc} active={active} />
        </aside>

        <div className={styles.content}>
          {beforeOutcome.map((item) => (
            <div key={item.key}>
              <CaseSection
                item={item}
                number={numberFor(item.key)}
                skipParagraphs={
                  item.key === "overview" && meta.roleParagraph !== undefined ? [meta.roleParagraph] : []
                }
              />
              {item.key === "overview" && roleParagraph && (
                <aside className={styles.contribution} aria-label="My contribution">
                  <p className={`mono ${styles.contributionLabel}`}>
                    My contribution
                    {meta.collaboration === "team" && <span> · within a team</span>}
                  </p>
                  <p>{roleParagraph}</p>
                </aside>
              )}
            </div>
          ))}

          {meta.gallery && meta.gallery.length > 0 && (
            <section id="artifacts" aria-labelledby="artifacts-title" className={styles.section}>
              <p className={`mono ${styles.sectionLabel}`}>{numberFor("artifacts")} · Artifacts</p>
              <h2 id="artifacts-title" className={styles.sectionTitle}>
                {meta.galleryTitle ?? "Project artifacts"}
              </h2>
              <Gallery images={meta.gallery} />
            </section>
          )}

          {fromOutcome.map((item) => (
            <CaseSection key={item.key} item={item} number={numberFor(item.key)} />
          ))}

          {(links.length > 0 || meta.restrictedNote) && (
            <section id="materials" aria-labelledby="materials-title" className={styles.section}>
              <p className={`mono ${styles.sectionLabel}`}>{numberFor("materials")} · Materials</p>
              <h2 id="materials-title" className={styles.sectionTitle}>
                Go deeper
              </h2>
              {meta.restrictedNote && (
                <p className={styles.restricted}>
                  <Icon name="lock" size={18} />
                  {meta.restrictedNote}
                </p>
              )}
              {links.length > 0 && (
                <ul className={styles.materials}>
                  {links.map((l) => (
                    <li key={l.href}>
                      <a href={l.href} target="_blank" rel="noopener noreferrer">
                        <span className="mono">{l.kind}</span>
                        <span>{l.label}</span>
                        <Icon name="arrow-up-right" />
                        <span className="visually-hidden"> (opens in a new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          )}
        </div>
      </div>

      {/* --------------------------------------- Prev / next */}
      <nav aria-label="More case studies" className={`container ${styles.pager}`}>
        {previous ? (
          <Link to={`/project/${previous.id}`} className={styles.pagerLink}>
            <span className="mono">
              <Icon name="arrow-left" size={16} /> Previous · {previous.number}
            </span>
            <span className={styles.pagerTitle}>{previous.name}</span>
          </Link>
        ) : (
          <span />
        )}
        <Link to="/portfolio" className={`mono ${styles.pagerIndex}`}>
          All work
        </Link>
        {next ? (
          <Link to={`/project/${next.id}`} className={`${styles.pagerLink} ${styles.pagerNext}`}>
            <span className="mono">
              Next · {next.number} <Icon name="arrow-right" size={16} />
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
