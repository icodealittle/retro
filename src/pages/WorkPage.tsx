import { useSearchParams } from "react-router-dom";
import { usePageMeta } from "../hooks/usePageMeta";
import { projects, projectsInDiscipline } from "../lib/projects";
import { disciplines, type Discipline } from "../data/projectData";
import { ProjectPreview } from "../components/ProjectPreview";
import { SectionHeading } from "../components/ui/SectionHeading";
import styles from "./WorkPage.module.css";

type Filter = Discipline | "all";

function isFilter(value: string | null): value is Filter {
  return value === "all" || disciplines.some((c) => c.id === value);
}

export default function WorkPage() {
  usePageMeta(
    "Work",
    "Every project by Alex Chea, newest first: human-centered AI, UX research, human factors, product strategy, engineering and data.",
  );
  const [params, setParams] = useSearchParams();
  const raw = params.get("category");
  const filter: Filter = isFilter(raw) ? raw : "all";

  // projects are already ordered newest first.
  const results = projectsInDiscipline(filter);
  const caseStudies = results.filter((p) => p.scale === "case-study");
  const briefs = results.filter((p) => p.scale === "brief");

  const select = (next: Filter) => {
    const nextParams = new URLSearchParams(params);
    if (next === "all") nextParams.delete("category");
    else nextParams.set("category", next);
    setParams(nextParams, { replace: true });
  };

  const options: { id: Filter; label: string; count: number }[] = [
    { id: "all", label: "All work", count: projects.length },
    ...disciplines.map((c) => ({ id: c.id, label: c.label, count: projectsInDiscipline(c.id).length })),
  ];
  const activeLabel = options.find((o) => o.id === filter)?.label ?? "All work";

  return (
    <div className={`container ${styles.page}`}>
      <SectionHeading
        level={1}
        eyebrow={`Work — ${String(projects.length).padStart(2, "0")} projects, newest first`}
        title="Work"
        intro="Client engagements, industry challenges, graduate research and independent builds. Filter by discipline, or read straight through."
      />

      <div className={styles.filters} role="group" aria-label="Filter projects by discipline">
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            className={styles.filter}
            aria-pressed={filter === o.id}
            onClick={() => select(o.id)}
          >
            {o.label}
            <span className={`mono ${styles.count}`}>{o.count}</span>
          </button>
        ))}
      </div>

      <p className={`mono ${styles.status}`} role="status">
        Showing {results.length} of {projects.length} · {activeLabel}
      </p>

      {caseStudies.length > 0 && (
        <section aria-labelledby="case-studies-title" className={styles.block}>
          <h2 id="case-studies-title" className={`mono ${styles.blockLabel}`}>
            Case studies
          </h2>
          <div className={styles.featuredGrid}>
            {caseStudies.map((p) => (
              <ProjectPreview key={p.id} project={p} variant="split" />
            ))}
          </div>
        </section>
      )}

      {briefs.length > 0 && (
        <section aria-labelledby="briefs-title" className={styles.block}>
          <h2 id="briefs-title" className={`mono ${styles.blockLabel}`}>
            Research papers & experiments
          </h2>
          <div className={styles.rows}>
            {briefs.map((p) => (
              <ProjectPreview key={p.id} project={p} variant="row" />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
