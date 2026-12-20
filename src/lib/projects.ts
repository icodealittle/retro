import {
  disciplines,
  projectsData,
  type ContentSection,
  type Discipline,
  type Metric,
  type ProjectDetail,
} from "../data/projectData";

/* =============================================================
   Read-only helpers over projectData. Pages use these instead of
   filtering the raw array, so ordering and selection rules live
   in one place.
   ============================================================= */

export interface Project extends ProjectDetail {
  /** Display number by recency: "01" is the most recent. */
  number: string;
  /** Title before the colon, e.g. "EasePatch". */
  name: string;
  /** Title after the colon, if any. */
  subtitle?: string;
}

/** How many projects the home page features. */
export const FEATURED_COUNT = 5;

function splitTitle(title: string): { name: string; subtitle?: string } {
  const i = title.indexOf(":");
  if (i === -1) return { name: title };
  return { name: title.slice(0, i).trim(), subtitle: title.slice(i + 1).trim() };
}

/** Most recent first; ties keep their order in projectData.ts. */
const byRecency = (a: ProjectDetail, b: ProjectDetail) => b.completed.localeCompare(a.completed);

export const projects: Project[] = [...projectsData]
  .map((p, i) => ({ p, i }))
  .sort((a, b) => byRecency(a.p, b.p) || a.i - b.i)
  .map(({ p }, i) => ({
    ...p,
    ...splitTitle(p.title),
    number: String(i + 1).padStart(2, "0"),
  }));

const byId = new Map(projects.map((p) => [p.id, p]));

export function getProject(id: string | undefined): Project | undefined {
  return id ? byId.get(id) : undefined;
}

/**
 * Home page selection. Pinned projects (featured: true) are always
 * included; the rest are the most recent case-study projects not
 * excluded with featured: false. The result is shown newest first,
 * so adding a newer project automatically rotates the oldest out.
 */
export function getFeaturedProjects(count = FEATURED_COUNT): Project[] {
  const pinned = projects.filter((p) => p.featured === true);
  const automatic = projects.filter(
    (p) => p.featured === undefined && p.scale === "case-study",
  );
  const picked = [...pinned, ...automatic.slice(0, Math.max(0, count - pinned.length))];
  return projects.filter((p) => picked.includes(p));
}

export function getLabProjects(): Project[] {
  return projects.filter((p) => p.lab);
}

export function projectsInDiscipline(d: Discipline | "all"): Project[] {
  return d === "all" ? projects : projects.filter((p) => p.disciplines.includes(d));
}

export function disciplineLabel(d: Discipline): string {
  return disciplines.find((x) => x.id === d)?.label ?? d;
}

export function getAdjacentProjects(id: string): { previous?: Project; next?: Project } {
  const i = projects.findIndex((p) => p.id === id);
  if (i === -1) return {};
  return { previous: projects[i - 1], next: projects[i + 1] };
}

/** The fixed reading order of a project page. */
export const SECTION_ORDER = [
  { key: "challenge", label: "Challenge & Objective" },
  { key: "approach", label: "Research & Approach" },
  { key: "insights", label: "Key Insights & Solutions" },
  { key: "outcomes", label: "Outcomes & Impact" },
] as const;

export type SectionKey = (typeof SECTION_ORDER)[number]["key"];

export function hasContent(s: ContentSection | undefined): s is ContentSection {
  return Boolean(s && (s.paragraphs.length || s.bullets?.length || s.ratings?.length));
}

/**
 * Parse a rating like "4.7/5" or a share like "80%" so it can be
 * drawn on a true-zero scale. Anything else returns null.
 */
export function parseScaledValue(value: string): { value: number; max: number } | null {
  const rating = value.match(/^\s*(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)\s*$/);
  if (rating) return { value: Number(rating[1]), max: Number(rating[2]) };
  const pct = value.match(/^\s*(\d+(?:\.\d+)?)\s*%\s*$/);
  if (pct) return { value: Number(pct[1]), max: 100 };
  return null;
}

export type { Metric };
