/* =============================================================
   Presentation metadata for projects.

   projectData.ts stays the single source of truth for project
   content (titles, roles, dates, sections, metrics, links). This
   file only adds how a project is *presented*: categories, feature
   order, imagery, and which existing metrics to surface first.
   Nothing here restates research content.

   To add a project: add it to projectData.ts, then add an entry
   below with the same id. Projects without an entry still render
   (see getProjectMeta's fallback).
   ============================================================= */

export type CategoryId =
  | "human-centered-ai"
  | "ux-research"
  | "product-design"
  | "engineering-systems"
  | "healthcare-human-factors";

export interface Category {
  id: CategoryId;
  label: string;
  short: string;
}

export const categories: Category[] = [
  { id: "human-centered-ai", label: "Human-Centered AI", short: "HCAI" },
  { id: "ux-research", label: "UX Research", short: "UXR" },
  { id: "product-design", label: "Product Design", short: "PD" },
  { id: "engineering-systems", label: "Engineering & Systems", short: "ENG" },
  { id: "healthcare-human-factors", label: "Healthcare & Human Factors", short: "HF" },
];

export type ProjectKind = "professional" | "competition" | "academic" | "personal";

export const kindLabels: Record<ProjectKind, string> = {
  professional: "Client engagement",
  competition: "Industry challenge",
  academic: "Academic study",
  personal: "Independent build",
};

export interface ProjectImage {
  /** Base path without size suffix, e.g. /assets/images/optimized/easepatch-anatomy */
  webpBase: string;
  /** Original asset, used as the <img> fallback. */
  fallback: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
}

export interface ProjectMeta {
  id: string;
  /** Short context line, e.g. the organisation or challenge. */
  context: string;
  /** One-line domain label shown in mono metadata. */
  domain: string;
  /** Only set where the project type is stated in existing content. */
  kind?: ProjectKind;
  categories: CategoryId[];
  /** Position on the home page's Selected Work (1 = first). */
  featuredRank?: number;
  /** Shown in the Lab as well as the Work index. */
  lab?: boolean;
  /**
   * "team" or "individual" only where the existing case study
   * text makes this explicit. Left undefined otherwise.
   */
  collaboration?: "team" | "individual";
  /**
   * Index into overview.content of the paragraph that describes
   * Alex's own role. It is lifted into a "My contribution" callout.
   */
  roleParagraph?: number;
  /** Labels of existing metrics to show first in previews. */
  previewMetrics?: string[];
  /** Materials are confidential; replaces the PDF link with a note. */
  restrictedNote?: string;
  cover?: ProjectImage;
  gallery?: ProjectImage[];
  galleryTitle?: string;
}

const img = (
  name: string,
  fallback: string,
  alt: string,
  caption?: string,
): ProjectImage => ({
  webpBase: `/assets/images/optimized/${name}`,
  fallback,
  alt,
  caption,
  width: 1600,
  height: 900,
});

const easepatchGallery: ProjectImage[] = [
  img(
    "easepatch-anatomy",
    "/assets/images/18.png",
    "Annotated line drawing of the EasePatch device: an oval on-body pump with an LED signal, a silicone adhesive layer, and a woven-mesh belt with a magnetic micro-clasp.",
    "Device anatomy mock-up",
  ),
  img(
    "easepatch-lowfi",
    "/assets/images/Sanofi Low-fedileity Mock up.png",
    "Three hand-drawn low-fidelity sketches: a belt with a drug cartridge on a body outline, a pre-filled medicine pouch, and an early annotated patch layout.",
    "Low-fidelity device sketches",
  ),
  img(
    "easepatch-userflow",
    "/assets/images/userflow.png",
    "User flow diagram: receive the device, attach it, drug delivery with LED states, notify, then dispose and replace, with an optional belt branch.",
    "User flow and LED status states",
  ),
  img(
    "easepatch-persona-maya",
    "/assets/images/7.png",
    "Persona slide for Maya, 48, a high school teacher and hiker starting self-administered subcutaneous injections.",
    "Patient persona: Maya",
  ),
  img(
    "easepatch-persona-alex",
    "/assets/images/8.png",
    "Persona slide for Alex, 31, a marketing manager and marathon runner managing type 1 diabetes.",
    "Patient persona: Alex",
  ),
  img(
    "easepatch-persona-chloe",
    "/assets/images/9.png",
    "Persona slide for Chloe, 29, an architect managing gestational diabetes at 28 weeks pregnant.",
    "Patient persona: Chloe",
  ),
  img(
    "easepatch-roadmap",
    "/assets/images/Sanofi Roadmap.png",
    "Twelve-month roadmap in four phases: concept prototyping, user testing and refinement, integrated device testing, and final prototype with pre-regulatory prep.",
    "Roadmap and resource allocation",
  ),
  img(
    "easepatch-budget",
    "/assets/images/Sanofi Financial .png",
    "Projected prototype-to-pilot budget by phase, totalling an estimated $255k to $450k over six to twelve months.",
    "Projected budget, prototype to pilot",
  ),
];

export const projectMeta: ProjectMeta[] = [
  {
    id: "healthcare-ai",
    context: "Comprehension & trust research",
    domain: "Healthcare · Human-centered AI",
    categories: ["human-centered-ai", "ux-research", "healthcare-human-factors"],
    featuredRank: 1,
    collaboration: "team",
    roleParagraph: 3,
    previewMetrics: ["Understanding Improvement", "Maximum Post-Use Trust", "Moderated Sessions"],
  },
  {
    id: "welchs-ai",
    context: "Welch's · Graduate consulting",
    domain: "Enterprise AI · Organizational research",
    kind: "professional",
    categories: ["human-centered-ai", "ux-research"],
    featuredRank: 2,
    collaboration: "team",
    roleParagraph: 3,
    previewMetrics: ["Stakeholder Interviews", "Departments", "Employees Supported"],
    restrictedNote:
      "Final presentation materials were prepared for Welch's and are not publicly available.",
  },
  {
    id: "whisk-whisper",
    context: "Working voice prototype",
    domain: "Conversational AI · Voice UX",
    categories: ["human-centered-ai", "engineering-systems", "product-design"],
    featuredRank: 3,
    lab: true,
    collaboration: "team",
    roleParagraph: 2,
  },
  {
    id: "easepatch",
    context: "Sanofi Device Innovation Challenge",
    domain: "Medical device · Human factors",
    kind: "competition",
    categories: ["healthcare-human-factors", "product-design", "ux-research"],
    featuredRank: 4,
    collaboration: "team",
    roleParagraph: 3,
    previewMetrics: ["User Confidence", "Feedback Clarity", "Participants"],
    cover: easepatchGallery[0],
    gallery: easepatchGallery,
    galleryTitle: "Personas, flows and device studies",
  },
  {
    id: "hydratrim",
    context: "L'Oréal Brandstorm 2025",
    domain: "Connected consumer product · Strategy",
    kind: "competition",
    categories: ["product-design", "healthcare-human-factors", "human-centered-ai"],
    featuredRank: 5,
    roleParagraph: 2,
    previewMetrics: ["Product Understanding", "Sustainability Value", "Target Price"],
  },
  {
    id: "alexos95",
    context: "This portfolio, version one",
    domain: "Portfolio · Frontend engineering",
    kind: "personal",
    categories: ["product-design", "engineering-systems"],
    lab: true,
    collaboration: "individual",
    previewMetrics: ["Task Time"],
  },
  {
    id: "zero-waste",
    context: "Behavioral experiment",
    domain: "Sustainability · Behavioral UX",
    kind: "academic",
    categories: ["ux-research", "product-design"],
    lab: true,
    previewMetrics: ["Behavior Adoption", "Participants", "Study Duration"],
  },
  {
    id: "figma",
    context: "Cognitive UX analysis",
    domain: "Mental models · Design tools",
    kind: "academic",
    categories: ["ux-research"],
    lab: true,
  },
  {
    id: "linkedin",
    context: "Cognitive UX analysis",
    domain: "Visual perception · Job search",
    kind: "academic",
    categories: ["ux-research"],
    lab: true,
  },
  {
    id: "lyft",
    context: "Cognitive UX analysis",
    domain: "Cognitive load · Emotional design",
    kind: "academic",
    categories: ["ux-research", "healthcare-human-factors"],
    lab: true,
  },
  {
    id: "mbta",
    context: "Cognitive UX analysis",
    domain: "Wayfinding · Metacognition",
    kind: "academic",
    categories: ["ux-research", "healthcare-human-factors"],
    lab: true,
  },
];

const metaById = new Map(projectMeta.map((m) => [m.id, m]));

export function getProjectMeta(id: string): ProjectMeta {
  return (
    metaById.get(id) ?? {
      id,
      context: "",
      domain: "",
      categories: [],
    }
  );
}
