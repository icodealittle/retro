import {
  projectsData,
  type Metric,
  type ProjectDetail,
  type Section,
} from "../data/projectData";
import { getProjectMeta, type CategoryId, type ProjectMeta } from "../data/projectMeta";

/* =============================================================
   Read-only helpers that join project content with presentation
   metadata. Components use these instead of reaching into the
   raw data, so the data shape can evolve in one place.
   ============================================================= */

export interface Project extends ProjectDetail {
  meta: ProjectMeta;
  /** Display number, in source order: "01", "02", ... */
  number: string;
  /** Title before the colon, e.g. "EasePatch". */
  name: string;
  /** Title after the colon, if any. */
  subtitle?: string;
}

/** Every case-study section key, in narrative order. */
export const SECTION_ORDER = [
  "overview",
  "research",
  "researchTesting",
  "process",
  "analysis",
  "insights",
  "designPhilosophy",
  "design",
  "designOutcome",
  "buildAnimations",
  "prototype",
  "recommendations",
  "outcome",
] as const;

export type SectionKey = (typeof SECTION_ORDER)[number];

/** Short labels for the table of contents (same names as the old tabs). */
export const SECTION_LABELS: Record<SectionKey, string> = {
  overview: "Overview",
  research: "Research",
  researchTesting: "Research & Testing",
  process: "Process",
  analysis: "Analysis",
  insights: "Insights",
  designPhilosophy: "Design Philosophy",
  design: "Design",
  designOutcome: "Design & Outcome",
  buildAnimations: "Build & Interaction",
  prototype: "Prototype",
  recommendations: "Recommendations",
  outcome: "Outcome",
};

function splitTitle(title: string): { name: string; subtitle?: string } {
  const i = title.indexOf(":");
  if (i === -1) return { name: title };
  return { name: title.slice(0, i).trim(), subtitle: title.slice(i + 1).trim() };
}

export const projects: Project[] = projectsData.map((p, i) => ({
  ...p,
  ...splitTitle(p.title),
  meta: getProjectMeta(p.id),
  number: String(i + 1).padStart(2, "0"),
}));

const byId = new Map(projects.map((p) => [p.id, p]));

export function getProject(id: string | undefined): Project | undefined {
  return id ? byId.get(id) : undefined;
}

export function getFeaturedProjects(): Project[] {
  return projects
    .filter((p) => p.meta.featuredRank !== undefined)
    .sort((a, b) => (a.meta.featuredRank ?? 0) - (b.meta.featuredRank ?? 0));
}

export function getLabProjects(): Project[] {
  return projects.filter((p) => p.meta.lab);
}

export function projectsInCategory(category: CategoryId | "all"): Project[] {
  if (category === "all") return projects;
  return projects.filter((p) => p.meta.categories.includes(category));
}

function hasContent(section: Section | undefined): section is Section {
  if (!section) return false;
  return Boolean(
    section.title ||
      section.content.length ||
      section.subsections?.length ||
      section.metrics?.length,
  );
}

export interface ResolvedSection {
  key: SectionKey;
  label: string;
  section: Section;
}

/** The sections a project actually has, in narrative order. */
export function getSections(project: ProjectDetail): ResolvedSection[] {
  return SECTION_ORDER.flatMap((key) => {
    const section = project[key];
    return hasContent(section)
      ? [{ key, label: SECTION_LABELS[key], section }]
      : [];
  });
}

/** All metrics a project reports, de-duplicated by label. */
export function getAllMetrics(project: ProjectDetail): Metric[] {
  const seen = new Set<string>();
  const out: Metric[] = [];
  for (const { section } of getSections(project)) {
    for (const m of section.metrics ?? []) {
      if (!seen.has(m.label)) {
        seen.add(m.label);
        out.push(m);
      }
    }
  }
  return out;
}

/** Metrics to show on a preview: the curated ones first, then the rest. */
export function getPreviewMetrics(project: Project, limit = 3): Metric[] {
  const all = getAllMetrics(project);
  const wanted = project.meta.previewMetrics;
  if (!wanted) return all.slice(0, limit);
  const picked = wanted
    .map((label) => all.find((m) => m.label === label))
    .filter((m): m is Metric => Boolean(m));
  return picked.slice(0, limit);
}

export function getAdjacentProjects(id: string): { previous?: Project; next?: Project } {
  const i = projects.findIndex((p) => p.id === id);
  if (i === -1) return {};
  return { previous: projects[i - 1], next: projects[i + 1] };
}

export interface ResourceLink {
  href: string;
  label: string;
  kind: "pdf" | "code" | "deck" | "document" | "link";
}

function describeLink(href: string, fallback: string): ResourceLink {
  if (/github\.com/.test(href)) return { href, label: "Source code on GitHub", kind: "code" };
  if (/figma\.com\/deck/.test(href)) return { href, label: "Presentation deck on Figma", kind: "deck" };
  if (/drive\.google\.com/.test(href)) return { href, label: "Full case study on Google Drive", kind: "document" };
  if (/\.pdf($|\?)/i.test(href)) return { href, label: "Full case study (PDF)", kind: "pdf" };
  return { href, label: fallback, kind: "link" };
}

/** External materials for a case study. Restricted projects show no PDF. */
export function getResourceLinks(project: Project): ResourceLink[] {
  const links: ResourceLink[] = [];
  if (project.pdfLink && !project.meta.restrictedNote) {
    links.push(describeLink(project.pdfLink, "Full case study"));
  }
  if (project.prototypeLink) {
    links.push(describeLink(project.prototypeLink, "View prototype"));
  }
  return links;
}

/**
 * Parse a rating like "4.7/5" or a share like "80%" so it can be
 * drawn on a true-zero scale. Anything else returns null and is
 * shown as text only.
 */
export function parseScaledValue(value: string): { value: number; max: number } | null {
  const rating = value.match(/^\s*(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)\s*$/);
  if (rating) return { value: Number(rating[1]), max: Number(rating[2]) };
  const pct = value.match(/^\s*(\d+(?:\.\d+)?)\s*%\s*$/);
  if (pct) return { value: Number(pct[1]), max: 100 };
  return null;
}

/**
 * A subsection whose every point reads "Label: 4.7/5" is a set of
 * ratings. Returns them as metrics so they can be charted.
 */
export function parseRatingList(points: string[]): Metric[] | null {
  const parsed = points.map((p) => {
    const m = p.match(/^(.+?):\s*(\d+(?:\.\d+)?\/\d+(?:\.\d+)?)$/);
    return m ? { label: m[1].trim(), value: m[2] } : null;
  });
  return parsed.every(Boolean) && parsed.length > 1 ? (parsed as Metric[]) : null;
}
