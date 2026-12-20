import { useSearchParams } from "react-router-dom";
import { usePageMeta } from "../hooks/usePageMeta";
import { projects, projectsInCategory } from "../lib/projects";
import { categories, type CategoryId } from "../data/projectMeta";
import { ProjectPreview } from "../components/ProjectPreview";
import { SectionHeading } from "../components/ui/SectionHeading";
import styles from "./WorkPage.module.css";

type Filter = CategoryId | "all";

function isFilter(value: string | null): value is Filter {
  return value === "all" || categories.some((c) => c.id === value);
}

export default function WorkPage() {
  usePageMeta(
    "Work",
    "Case studies by Alex Chea in human-centered AI, UX research, product design, engineering, and healthcare human factors.",
  );
  const [params, setParams] = useSearchParams();
  const raw = params.get("category");
  const filter: Filter = isFilter(raw) ? raw : "all";

  const results = projectsInCategory(filter);
  const featured = results
    .filter((p) => p.meta.featuredRank !== undefined)
    .sort((a, b) => (a.meta.featuredRank ?? 0) - (b.meta.featuredRank ?? 0));
  const rest = results.filter((p) => p.meta.featuredRank === undefined);

  const select = (next: Filter) => {
    const nextParams = new URLSearchParams(params);
    if (next === "all") nextParams.delete("category");
    else nextParams.set("category", next);
    setParams(nextParams, { replace: true });
  };

  const options: { id: Filter; label: string; count: number }[] = [
    { id: "all", label: "All work", count: projects.length },
    ...categories.map((c) => ({ id: c.id, label: c.label, count: projectsInCategory(c.id).length })),
  ];
  const activeLabel = options.find((o) => o.id === filter)?.label ?? "All work";

  return (
    <div className={`container ${styles.page}`}>
      <SectionHeading
        level={1}
        eyebrow={`Work — ${String(projects.length).padStart(2, "0")} projects`}
        title="Work"
        intro="Client engagements, industry challenges, working prototypes and academic research. Filter by discipline, or read the index straight through."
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

      {featured.length > 0 && (
        <section aria-labelledby="featured-title" className={styles.block}>
          <h2 id="featured-title" className={`mono ${styles.blockLabel}`}>
            Featured case studies
          </h2>
          <div className={styles.featuredGrid}>
            {featured.map((p, i) => (
              <ProjectPreview
                key={p.id}
                project={p}
                variant={i === 0 && featured.length > 1 ? "feature" : "split"}
              />
            ))}
          </div>
        </section>
      )}

      {rest.length > 0 && (
        <section aria-labelledby="index-title" className={styles.block}>
          <h2 id="index-title" className={`mono ${styles.blockLabel}`}>
            {featured.length ? "Research, experiments & builds" : "Projects"}
          </h2>
          <div className={styles.rows}>
            {rest.map((p) => (
              <ProjectPreview key={p.id} project={p} variant="row" />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
