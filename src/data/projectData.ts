/* =============================================================
   Project data: the single source of truth for every project.

   Home, Work, Lab and each case-study page read from this file.
   To add a project, add one object to `projectsData`; nothing else
   needs to change. Featured projects on the home page are chosen
   automatically (see lib/projects.ts → getFeaturedProjects):
   the most recent "case-study" scale projects by `completed` date,
   with `featured: true` to pin and `featured: false` to exclude.

   Sources: the previous projectData.ts, the PDFs in public/pdfs,
   the portfolio deck and the resume. Nothing here is invented;
   where a source is silent (e.g. team size), the field is omitted.
   ============================================================= */

/* ---------- Taxonomy ---------------------------------------- */

export type Discipline =
  | "human-centered-ai"
  | "ux-research"
  | "human-factors"
  | "product-strategy"
  | "engineering-systems"
  | "data-analytics";

export const disciplines: { id: Discipline; label: string; short: string }[] = [
  { id: "human-centered-ai", label: "Human-Centered AI", short: "HCAI" },
  { id: "ux-research", label: "UX Research", short: "UXR" },
  { id: "human-factors", label: "Human Factors", short: "HF" },
  { id: "product-strategy", label: "Product Design & Strategy", short: "PDS" },
  { id: "engineering-systems", label: "Engineering & Systems", short: "ENG" },
  { id: "data-analytics", label: "Data & Analytics", short: "DATA" },
];

export type ProjectKind =
  | "client"
  | "competition"
  | "course-project"
  | "research-study"
  | "paper"
  | "personal";

export const kindLabels: Record<ProjectKind, string> = {
  client: "Client engagement",
  competition: "Industry challenge",
  "course-project": "Graduate design project",
  "research-study": "Research study",
  paper: "Research paper",
  personal: "Independent build",
};

/* ---------- Content shapes ---------------------------------- */

export interface Metric {
  label: string;
  value: string;
}

export interface ResourceLink {
  label: string;
  href: string;
  type: "report" | "presentation" | "case-study" | "paper" | "prototype" | "code" | "figma" | "document" | "video";
}

export interface ProjectImage {
  /** Base path without size suffix; -800.webp and -1600.webp must exist. */
  webpBase: string;
  /** JPEG/PNG fallback for browsers without WebP. */
  fallback: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
}

export interface ContentSection {
  paragraphs: string[];
  bullets?: string[];
  /** Ratings like "4.7/5" are drawn as a true-zero bar chart. */
  ratings?: Metric[];
  ratingsCaption?: string;
}

export interface ProjectDetail {
  /** URL slug: /project/:id. Never change an existing id. */
  id: string;
  title: string;
  /** Organization, client or programme. */
  organization?: string;
  role: string;
  /** e.g. "Team of 3". Omitted when the source doesn't say. */
  team?: string;
  collaboration?: "team" | "individual";
  /** Alex's own contribution, kept separate from team results. */
  contribution?: string;
  /** Human-readable timeline. */
  timeline: string;
  /** Completion as YYYY-MM, used for ordering. */
  completed: string;
  kind: ProjectKind;
  /** "case-study" (200–350 words) or "brief" (100–200 words). */
  scale: "case-study" | "brief";
  disciplines: Discipline[];
  /** true pins to the home page; false keeps it off. Omit for automatic. */
  featured?: boolean;
  /** Also listed in the Lab. */
  lab?: boolean;

  /** 25–40 words, for previews. */
  description: string;
  /** 40–60 words: problem, objective, contribution, outcome. */
  summary: string;
  /** 3–5 evidence-driven points. */
  highlights: string[];
  /** Headline numbers. The first one or two appear on previews. */
  metrics: Metric[];

  challenge: ContentSection;
  approach: ContentSection;
  insights: ContentSection;
  outcomes: ContentSection;

  tags: string[];
  tools?: string[];
  resources: ResourceLink[];
  /** Shown instead of resources when materials are confidential. */
  restrictedNote?: string;

  cover?: ProjectImage;
  gallery?: ProjectImage[];
  galleryTitle?: string;
}

/* ---------- Image helpers ----------------------------------- */

const optimized = (
  name: string,
  fallback: string,
  alt: string,
  caption: string,
  width = 1600,
  height = 900,
): ProjectImage => ({
  webpBase: `/assets/images/optimized/${name}`,
  fallback,
  alt,
  caption,
  width,
  height,
});

const easepatchGallery: ProjectImage[] = [
  optimized(
    "easepatch-anatomy",
    "/assets/images/18.png",
    "Annotated line drawing of the EasePatch device: an oval on-body pump with an LED signal, a silicone adhesive layer, and a woven-mesh belt with a magnetic micro-clasp.",
    "Device anatomy mock-up",
  ),
  optimized(
    "easepatch-lowfi",
    "/assets/images/Sanofi Low-fedileity Mock up.png",
    "Three hand-drawn low-fidelity sketches: a belt with a drug cartridge on a body outline, a pre-filled medicine pouch, and an early annotated patch layout.",
    "Low-fidelity device sketches",
  ),
  optimized(
    "easepatch-userflow",
    "/assets/images/userflow.png",
    "User flow diagram: receive the device, attach it, drug delivery with LED states, notify, then dispose and replace, with an optional belt branch.",
    "User flow and LED status states",
  ),
  optimized(
    "easepatch-persona-maya",
    "/assets/images/7.png",
    "Persona slide for Maya, 48, a high school teacher and hiker starting self-administered subcutaneous injections.",
    "Patient persona: Maya",
  ),
  optimized(
    "easepatch-persona-alex",
    "/assets/images/8.png",
    "Persona slide for a 31-year-old marketing manager and marathon runner managing type 1 diabetes.",
    "Patient persona: marathon runner with type 1 diabetes",
  ),
  optimized(
    "easepatch-persona-chloe",
    "/assets/images/9.png",
    "Persona slide for Chloe, 29, an architect managing gestational diabetes at 28 weeks pregnant.",
    "Patient persona: Chloe",
  ),
  optimized(
    "easepatch-roadmap",
    "/assets/images/Sanofi Roadmap.png",
    "Twelve-month roadmap in four phases: concept prototyping, user testing and refinement, integrated device testing, and final prototype with pre-regulatory prep.",
    "Roadmap and resource allocation",
  ),
  optimized(
    "easepatch-budget",
    "/assets/images/Sanofi Financial .png",
    "Projected prototype-to-pilot budget by phase, totalling an estimated $255k to $450k over six to twelve months.",
    "Projected budget, prototype to pilot",
  ),
];

const trustCuesGallery: ProjectImage[] = [
  optimized(
    "trust-cues-preferred-cue",
    "/assets/images/projects/trust-cues-preferred-cue.jpg",
    "Bar chart of the one trust cue participants would keep: explanation of reasoning 6, clinician review 5, and one each for certainty, accountability, data handling and none.",
    "The one cue participants would keep (N = 15)",
  ),
  optimized(
    "trust-cues-ai-advice",
    "/assets/images/projects/trust-cues-ai-advice.jpg",
    "Slide showing the standardized AI reply to a two-day itchy rash question, with 13 of 15 participants choosing home care afterwards.",
    "The AI's advice and the second action choice",
  ),
  optimized(
    "trust-cues-rating-grid",
    "/assets/images/projects/trust-cues-rating-grid.jpg",
    "Stacked bars of how each of the five trust cues was rated from 1 (matters most) to 4 (matters least).",
    "How each cue was rated",
  ),
  optimized(
    "trust-cues-doctor-vs-ai",
    "/assets/images/projects/trust-cues-doctor-vs-ai.jpg",
    "Stacked bar: if a doctor and an AI tool disagreed, 8 would definitely follow the doctor, 4 probably the doctor, 3 said it depends, and none chose the AI.",
    "If a doctor and an AI tool disagreed",
  ),
];

const badavasGallery: ProjectImage[] = [
  optimized(
    "badavas-client-database",
    "/assets/images/projects/badavas-client-database.jpg",
    "Prototype screens of the Centralized Client Database: a searchable sponsor directory with filters and verified profiles, and a nominate-a-sponsor intake form.",
    "Centralized Client Database prototype",
    1600,
    800,
  ),
  optimized(
    "badavas-faculty-journey",
    "/assets/images/projects/badavas-faculty-journey.jpg",
    "Faculty journey from Source to Review, with the heaviest friction at sourcing and vetting clients and at managing communication.",
    "Current faculty journey and friction points",
    1600,
    800,
  ),
  optimized(
    "badavas-what-we-heard",
    "/assets/images/projects/badavas-what-we-heard.jpg",
    "Three findings, each reported by 8 of 8 professors: sourcing clients, course-appropriate fit, and planning and expectations, with supporting quotes.",
    "What we heard from professors",
    1600,
    800,
  ),
  optimized(
    "badavas-opportunities",
    "/assets/images/projects/badavas-opportunities.jpg",
    "Cost and difficulty matrix of support concepts, with the Centralized Client Database as the primary recommendation and onboarding, check-ins, three-way feedback and Falcon Forum as complements.",
    "Evaluating opportunities for institutional support",
    1600,
    800,
  ),
];

/* ---------- Projects ---------------------------------------- */

export const projectsData: ProjectDetail[] = [
  /* =========================================================
     TRUST CUES IN GENERATIVE AI FOR HEALTHCARE (new)
  ========================================================= */
  {
    id: "genai-healthcare-trust-cues",
    title: "Trust Cues in Generative AI for Healthcare",
    organization: "Bentley University · HF795 research study",
    role: "Project Leader & Researcher",
    team: "Team of 3",
    collaboration: "team",
    timeline: "Fall 2026",
    completed: "2026-12",
    kind: "research-study",
    scale: "case-study",
    disciplines: ["human-centered-ai", "ux-research", "human-factors", "data-analytics"],

    description:
      "A mixed-methods survey asking which interface cues make people more willing to follow health advice from generative AI. Fifteen adults weighed five cues, from explained reasoning to clinician oversight.",
    summary:
      "Generative AI can answer health questions, but people need reasons to act on its advice. Our three-person team surveyed 15 adults with a self-care scenario to learn which of five interface cues most increases willingness to follow an AI recommendation. Explanation of reasoning and clinician review led, and no participant chose AI over their doctor.",
    highlights: [
      "11 of 15 participants (73%) chose explanation of reasoning or clinician review as the one cue they would keep.",
      "14 of 15 agreed with the AI's advice, yet 0 of 15 would follow an AI over their doctor if the two disagreed.",
      "Three participants said an AI's stated confidence means little because it can sound sure while being wrong.",
      "Communication of certainty ranked lowest of the five cues (median 3, where 1 means it matters most).",
    ],
    metrics: [
      { label: "Kept reasoning or clinician review", value: "11 of 15" },
      { label: "Would follow AI over their doctor", value: "0 of 15" },
      { label: "Participants", value: "15" },
    ],

    challenge: {
      paragraphs: [
        "Healthcare has been slow to adopt large language models because users doubt the output and can't see how answers are reached. A wrong recommendation can harm a patient, so trust decides whether people rely on these tools. We asked which cues users put first, and how reasoning differs with baseline trust in AI.",
      ],
    },
    approach: {
      paragraphs: [
        "An exploratory mixed-methods survey ran in Google Forms from October 28 to November 11, 2026. Participants read an itchy-rash self-care scenario, chose an action, read a standardized AI recommendation, chose again, then rated five cues and explained their choices.",
      ],
      bullets: [
        "Five cues: explanation of reasoning, communication of certainty, clinician oversight, accountability, data handling",
        "Descriptive statistics in JASP, plus a Wilcoxon signed-rank test on before/after choices",
        "Inductive thematic analysis of open-ended answers",
      ],
    },
    insights: {
      paragraphs: [
        "Participants used generative AI as a source of information and kept the physician as the authority. For a more serious decision, eight said they would lean more on a professional.",
      ],
      bullets: [
        "Show how a recommendation was reached, not just how confident the model is",
        "Make clinician oversight visible in the interface",
      ],
    },
    outcomes: {
      paragraphs: [
        "A research report and poster with two design recommendations for healthcare AI teams.",
        "Limitations: a convenience sample of 15, one low-stakes scenario and stated rather than observed behavior. Most participants already chose home care before the AI suggested it, so agreement may reflect the content rather than trust in the AI.",
      ],
    },

    tags: ["Healthcare AI", "Trust", "Survey Research", "Mixed Methods", "Thematic Analysis"],
    tools: ["Google Forms", "JASP"],
    resources: [
      { label: "View Research Report", href: "/pdfs/GenAI_Healthcare_Trust_Cues_Report.pdf", type: "report" },
      { label: "View Project Presentation", href: "/pdfs/GenAI_Healthcare_Trust_Cues_Presentation.pdf", type: "presentation" },
    ],
    cover: trustCuesGallery[0],
    gallery: trustCuesGallery,
    galleryTitle: "Results from the poster",
  },

  /* =========================================================
     BADAVAS CENTER: SCALING EXPERIENTIAL LEARNING (new)
  ========================================================= */
  {
    id: "badavas-experiential-learning",
    title: "Scaling Experiential Learning at Bentley",
    organization: "Badavas Center for Innovation, Bentley University · HF775 Design Innovation",
    role: "UX Researcher & Strategist",
    team: "Team of 4",
    collaboration: "team",
    timeline: "Fall 2026",
    completed: "2026-12",
    kind: "course-project",
    scale: "case-study",
    disciplines: ["ux-research", "product-strategy", "human-factors"],

    description:
      "Interviews with eight graduate professors showed how much client-project coordination they carry alone. We proposed a centralized client database, with a working prototype, that shares the load without taking away faculty control.",
    summary:
      "Bentley professors who run client projects source, vet and manage clients largely on their own, so workloads and student experiences vary. Our four-person team interviewed eight faculty, mapped their journey and audited three peer schools. We recommended a centralized client database, prototyped it, and showed how the Badavas Center could take on sourcing while professors keep ownership.",
    highlights: [
      "8 of 8 professors described friction in sourcing clients, finding course-appropriate fit, and setting expectations.",
      "Three faculty archetypes emerged: established network, limited network, and those who prioritize flexibility and control.",
      "7 of 8 said ownership after matching matters, so the design supports faculty rather than centralizing control.",
      "A live prototype covers finding a client, nominating one, Badavas review and a Falcon Forum Q&A space.",
    ],
    metrics: [
      { label: "Professors interviewed", value: "8" },
      { label: "Said ownership after matching matters", value: "7 of 8" },
      { label: "Peer schools audited", value: "3" },
    ],

    challenge: {
      paragraphs: [
        "Experiential learning is valued but runs informally. Each professor handles client coordination differently, from finding clients to reviewing outcomes, creating uneven workloads for faculty and uneven experiences for clients and students.",
        "How might we reduce the barriers professors face in client-based experiential learning while preserving their flexibility and autonomy?",
      ],
    },
    approach: {
      paragraphs: [
        "We interviewed eight professors across six academic backgrounds, seven of whom teach graduate courses, and synthesized the interviews through thematic coding and journey mapping.",
      ],
      bullets: [
        "Faculty journey mapped across Source, Vet, Plan, Align, Manage and Review",
        "Competitive audit of Northeastern, Clark and Bryant",
        "Concepts scored on relative cost and implementation difficulty",
      ],
    },
    insights: {
      paragraphs: [
        "The heaviest friction sits at the start. Personal networks limit access, the right client must bring a problem that fits the course, and partnerships need clear limits before work begins.",
      ],
      bullets: [
        "Primary recommendation: a centralized client database with search, verified profiles, shared intake and Badavas verification",
        "Complements: client onboarding, a project menu, three-way feedback, and Falcon Forum, where students ask, professors approve and sponsors reply",
      ],
    },
    outcomes: {
      paragraphs: [
        "We delivered a recommendation, a future-state journey that moves sourcing and vetting to the Badavas Center when faculty opt in, and a clickable prototype.",
        "Next steps the team identified: test the concept with faculty, widen the interview pool, and validate implementation feasibility at Bentley.",
      ],
    },

    tags: ["Service Design", "Stakeholder Interviews", "Journey Mapping", "Competitive Audit", "Prototyping"],
    tools: ["Figma", "Miro"],
    resources: [
      { label: "View Project Presentation", href: "/pdfs/Badavas_Experiential_Learning_Presentation.pdf", type: "presentation" },
      { label: "Open Live Prototype", href: "https://sponsor-proto-2.vercel.app/", type: "prototype" },
    ],
    cover: badavasGallery[0],
    gallery: badavasGallery,
    galleryTitle: "Research synthesis and prototype",
  },

  /* =========================================================
     HEALTHCARE AI: COMPREHENSION & TRUST
  ========================================================= */
  {
    id: "healthcare-ai",
    title: "Healthcare AI: Comprehension & Trust Study",
    organization: "Confidential healthcare client",
    role: "Co-Project Lead & UX Researcher",
    collaboration: "team",
    contribution:
      "I co-led the study: structuring the research, moderating sessions, analyzing behavioral and qualitative evidence, mapping the experience, and turning findings into recommendations.",
    timeline: "Jan 2026 – May 2026",
    completed: "2026-05",
    kind: "client",
    scale: "case-study",
    disciplines: ["human-centered-ai", "ux-research", "human-factors"],

    description:
      "Moderated usability research on how patients interpret AI-generated summaries of their medical notes, and which interface signals build or erode trust in a clinical AI tool.",
    summary:
      "Patients often leave appointments confused by complex medical notes. For a confidential healthcare client, I co-led an evaluation of an AI tool that simplifies them. Across five moderated sessions, diagnosis understanding improved by 4.4 points and four of five participants rated post-use trust 7 out of 7. Findings shaped recommendations to integrate the tool into the client's patient portal.",
    highlights: [
      "Diagnosis understanding rose 4.4 points from pre- to post-use; 4 of 5 participants rated trust 7/7 afterwards.",
      "No login, automatic PHI/PII redaction, regulatory registration and clear AI disclaimers acted as table-stakes trust signals.",
      "Precision framing backfired: “87% medically accurate” was read as “1 in 10 could be wrong.”",
      "The question generator was the most frustrating feature (avg 3.25/7), and adding an appointment to a calendar was the hardest task.",
    ],
    metrics: [
      { label: "Diagnosis understanding", value: "+4.4 pts" },
      { label: "Rated post-use trust 7/7", value: "4 of 5" },
      { label: "Moderated sessions", value: "5" },
    ],

    challenge: {
      paragraphs: [
        "AI can simplify health information, but simplification does not guarantee understanding. For this client, patient trust directly determines whether AI-enabled tools get adopted, so the study had to examine comprehension and trust together.",
      ],
    },
    approach: {
      paragraphs: [
        "Five remote moderated sessions using a think-aloud protocol, with comprehension rated before and after use.",
      ],
      bullets: [
        "Pre/post comprehension and trust ratings on Likert scales",
        "Task performance across summary, question and calendar workflows",
        "Synthesis of behavioral friction patterns into experience recommendations",
      ],
    },
    insights: {
      paragraphs: [
        "Trust tracked comprehension, but it needed to be calibrated rather than maximized. Input limits, a “Try for Free” label and inconsistent privacy language eroded confidence even when summaries were good.",
      ],
      bullets: [
        "Bring note summaries into the patient portal, where clinical trust already exists",
        "Import notes automatically instead of pasting them in",
        "Replace the static question list with a context-aware assistant",
        "Pre-fill appointment details for one-click calendar saves",
      ],
    },
    outcomes: {
      paragraphs: [
        "The study gave the client a portal-integration direction and a prioritized set of interaction fixes. With five participants, results are directional rather than generalizable.",
      ],
    },

    tags: ["Healthcare UX", "Human-Centered AI", "Usability Testing", "Think-Aloud", "Research Synthesis"],
    resources: [],
    restrictedNote: "Final presentation materials were prepared for the healthcare client and are not publicly available.",
  },

  /* =========================================================
     WELCH'S AI ADOPTION
  ========================================================= */
  {
    id: "welchs-ai",
    title: "Welch's AI Adoption Insights",
    organization: "Welch's · Bentley University graduate consulting",
    role: "Graduate Consultant",
    collaboration: "team",
    contribution:
      "My focus was stakeholder research, qualitative synthesis and adoption analysis. I also designed the executive presentation materials for the phased rollout.",
    timeline: "Sep 2025 – Dec 2025",
    completed: "2025-12",
    kind: "client",
    scale: "case-study",
    disciplines: ["human-centered-ai", "ux-research", "product-strategy", "data-analytics"],

    description:
      "Mixed-methods research into why generative AI adoption varied so widely across Welch's teams, turned into a three-phase rollout plan designed to support more than 200 employees.",
    summary:
      "Welch's employees had access to generative AI, but adoption varied widely between teams. Our graduate consulting team interviewed 12 stakeholders across three departments to find out why. Hesitation came from unclear use cases, training gaps and uncertainty about output quality rather than lack of interest, so we proposed a phased rollout for more than 200 employees.",
    highlights: [
      "Interviewed 12 stakeholders across 3 departments and triangulated with available usage analytics.",
      "Barriers were practical: no structured training, unclear productivity return, and low confidence evaluating AI output.",
      "AI readiness differed by department, so a single organization-wide rollout would have missed real workflow differences.",
      "Recommended three phases: build AI literacy, run measurable workflow pilots, then scale what works.",
    ],
    metrics: [
      { label: "Stakeholder interviews", value: "12" },
      { label: "Departments", value: "3" },
      { label: "Employees in scope", value: "200+" },
    ],

    challenge: {
      paragraphs: [
        "The question wasn't whether employees had AI tools, but why use differed between teams and what would make adoption sustainable. We reframed it from “how do we get everyone to use AI?” to “what support lets specific teams use it well?”",
      ],
    },
    approach: {
      paragraphs: ["A mixed-methods study combining interviews with available usage data."],
      bullets: [
        "Semi-structured interviews, thematic coding and affinity mapping",
        "Cross-department comparison of workflows and readiness",
        "Topics included current use, perceived value, training needs and responsible-use concerns",
      ],
    },
    insights: {
      paragraphs: [
        "Employees were curious but unsure where AI fit and whether learning it would pay off. They needed task-specific examples, not generic demos, and training that covered limitations as well as capabilities.",
      ],
      bullets: [
        "Phase 1: practical AI literacy with department-specific use cases",
        "Phase 2: measurable pilots tracking time saved, quality and confidence",
        "Phase 3: standardize proven workflows and grow internal AI champions",
      ],
    },
    outcomes: {
      paragraphs: [
        "Welch's received a phased plan that treats generative AI as an organizational capability rather than a software purchase, with governance that matures alongside experimentation.",
      ],
    },

    tags: ["AI Strategy", "Mixed-Methods Research", "Stakeholder Interviews", "Organizational Change"],
    resources: [],
    restrictedNote: "Final presentation materials were prepared for Welch's and are not publicly available.",
  },

  /* =========================================================
     WHISK & WHISPER
  ========================================================= */
  {
    id: "whisk-whisper",
    title: "Whisk & Whisper: Voice-Enabled Cooking Assistant",
    organization: "Bentley University · HF764 Conversational UI",
    role: "Technical Lead & UX Systems Architect",
    collaboration: "team",
    contribution:
      "As technical lead, I translated user needs into feature workflows, interaction logic and system requirements, and owned the hand-off between the interface and the voice service.",
    timeline: "Sep 2025 – Dec 2025",
    completed: "2025-12",
    kind: "course-project",
    scale: "case-study",
    lab: true,
    disciplines: ["human-centered-ai", "engineering-systems", "product-strategy", "ux-research"],

    description:
      "A hands-free, voice-first cooking assistant for people who find recipes on social media. Five moderated sessions exposed state and feedback failures that reshaped the interaction architecture.",
    summary:
      "Following short-form video recipes while cooking means constant rewinding and losing your place. Our team built Whisk & Whisper, a voice-first assistant that guides recipes step by step. As technical lead, I designed the interaction logic and system architecture. Five moderated sessions surfaced looping, state and feedback failures, which we fixed in the next iteration.",
    highlights: [
      "Five moderated think-aloud sessions (ages 21–35), each with five tasks across the Figma and voice prototypes.",
      "Average satisfaction of 2.5/5 in testing pointed to real interaction failures rather than polish issues.",
      "The assistant heard itself and looped “next”; the microphone now pauses while speech plays back.",
      "Step-state tracking (current step, last command) makes “repeat” always refer to the active step.",
    ],
    metrics: [
      { label: "Moderated sessions", value: "5" },
      { label: "Avg satisfaction in testing", value: "2.5/5" },
      { label: "Core voice intents", value: "5" },
    ],

    challenge: {
      paragraphs: [
        "Cooking divides attention between hands, heat and timing. Recipe apps assume you can keep looking at and touching a screen. We treated it as a hands-busy interaction problem: deliver the right step at the right moment without asking users to remember extra detail.",
      ],
    },
    approach: {
      paragraphs: [
        "User research and competitor analysis led to journey mapping, MVP prioritization and a conversational design built around “Chef,” a friendly cooking persona.",
      ],
      bullets: [
        "A small, memorable intent set: Start, Next, Repeat, Previous and Tip",
        "Recipes modelled as states, so the assistant always knows where the user is",
        "Testing focused on failure cases: unrecognized phrasing, repeats, interruptions and desynchronized state",
      ],
    },
    insights: {
      paragraphs: [
        "A natural-sounding voice isn't enough. Conversational AI needs clear states, predictable behavior and recovery when speech recognition fails.",
      ],
      bullets: [
        "Ingredient confirmation flow, spoken and on screen",
        "A clear completion cue at the end of a recipe",
        "Glowing mic indicator for listening and speaking states, with glanceable step progress",
        "Recipe import from Instagram and TikTok",
      ],
    },
    outcomes: {
      paragraphs: [
        "A working prototype showing how voice can support a physical task when touching a screen is inconvenient. The 2.5/5 satisfaction score comes from the sessions that drove these fixes.",
      ],
    },

    tags: ["Voice UX", "Conversational AI", "Interaction Design", "Prototyping", "Usability Testing"],
    tools: ["JavaScript", "Node.js", "Express", "Web Speech API", "OpenAI text-to-speech", "Figma"],
    resources: [
      { label: "View Source Code on GitHub", href: "https://github.com/icodealittle/whisk-whisper", type: "code" },
      { label: "Watch Prototype Walkthrough", href: "https://drive.google.com/file/d/1k7P1grdSrQuyJ-V4GHTz0zCPiqyzdFj6/view?usp=sharing", type: "video" },
    ],
  },

  /* =========================================================
     EASEPATCH
  ========================================================= */
  {
    id: "easepatch",
    title: "EasePatch: Sanofi Device Innovation Challenge",
    organization: "Sanofi 2025 Device Innovation Challenge",
    role: "Project Manager & UX Designer",
    collaboration: "team",
    contribution:
      "I managed the project and led UX research, product design and human factors integration, coordinating research, feasibility and the final narrative presented to industry judges and Sanofi product leadership.",
    timeline: "May 2025 – Oct 2025",
    completed: "2025-10",
    kind: "competition",
    scale: "case-study",
    disciplines: ["human-factors", "product-strategy", "ux-research"],

    description:
      "A patient-first wearable for large-volume drug delivery, designed around comfort, discretion and confidence for people who self-inject. Testing with ten participants rated user confidence 4.9 out of 5.",
    summary:
      "Large-volume on-body drug delivery devices can work clinically and still leave patients anxious and self-conscious. For Sanofi's 2025 Device Innovation Challenge, I managed the project and led UX and human factors work on EasePatch, a smart patch with an optional belt. Testing with 10 participants rated confidence 4.9/5 and feedback clarity 4.8/5.",
    highlights: [
      "Interviews with 10 participants surfaced three needs: less pain and irritation, confidence through feedback, and a discreet form.",
      "An LED and haptic status system (blue ready, yellow active, red error) targeted the uncertainty that drove anxiety.",
      "Usability testing with patients and clinicians averaged 4.5–4.9 out of 5 across five measures.",
      "Defined a 12-month roadmap and a $255K–$450K prototype-to-pilot budget.",
    ],
    metrics: [
      { label: "User confidence", value: "4.9/5" },
      { label: "Feedback clarity", value: "4.8/5" },
      { label: "Participants", value: "10" },
    ],

    challenge: {
      paragraphs: [
        "Existing on-body devices put function before experience. Patients worry about discomfort, visibility, adhesive irritation and whether the device is working. The goal was a patient-first device that builds confidence while staying within sustainability and regulatory constraints.",
      ],
    },
    approach: {
      paragraphs: [
        "User interviews and affinity mapping produced three patient personas, a user flow from receiving the device to replacing it, and a two-part concept tested with 10 participants.",
      ],
      bullets: [
        "Evaluated application, comfort, status understanding, discretion and confidence",
        "Ratings combined with participant comments to direct iterations",
      ],
      ratings: [
        { label: "Ease of application", value: "4.7/5" },
        { label: "Comfort & adhesion", value: "4.6/5" },
        { label: "Feedback clarity", value: "4.8/5" },
        { label: "Discretion", value: "4.5/5" },
        { label: "User confidence", value: "4.9/5" },
      ],
      ratingsCaption: "Usability ratings, 10 participants, scale 0–5",
    },
    insights: {
      paragraphs: [
        "Comfort and emotional reassurance were closely connected. Clear status feedback reduced anxiety, and a low-profile, neutral form supported discretion.",
      ],
      bullets: [
        "Simplified LED sequence and haptic confirmation of state changes",
        "Softer, temperature-adaptive adhesive and a more adjustable belt clasp",
        "Modular battery and recyclable components",
        "Companion app prototype for dose tracking",
      ],
    },
    outcomes: {
      paragraphs: [
        "EasePatch was presented to industry judges and Sanofi product leadership with a 12-month development roadmap and a budget from concept refinement through pilot manufacturing. Feedback, comfort and discretion became product requirements rather than aesthetic extras.",
      ],
    },

    tags: ["Medical Device", "Human Factors", "Patient Research", "Usability Testing", "Product Strategy"],
    resources: [
      { label: "View Full Case Study", href: "/pdfs/Sanofi.pdf", type: "case-study" },
      {
        label: "View Project Presentation (Figma)",
        href: "https://www.figma.com/deck/w5EER5qMAfYm1QdY7cGMXO/Sanofi?node-id=232-1171&t=jfc4DMtvj8gZmeGH-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1",
        type: "figma",
      },
    ],
    cover: easepatchGallery[0],
    gallery: easepatchGallery,
    galleryTitle: "Personas, flows and device studies",
  },

  /* =========================================================
     HYDRATRIM
  ========================================================= */
  {
    id: "hydratrim",
    title: "Hydra-Trim: L'Oréal Brandstorm 2025",
    organization: "L'Oréal Brandstorm 2025",
    role: "Product Manager & Human Factors Researcher",
    contribution:
      "I combined product management with human factors research: customer needs, positioning, usability, feature direction, cost and business feasibility.",
    timeline: "Nov 2024 – Apr 2025",
    completed: "2025-04",
    kind: "competition",
    scale: "case-study",
    disciplines: ["product-strategy", "human-factors", "ux-research"],

    description:
      "A hydration-tracking smart shaver for Gen Z, priced at $70–$100 between premium and connected grooming. Testing with eight participants led to a simpler, icon-led interface.",
    summary:
      "For L'Oréal Brandstorm 2025, HydraTrim combined bio-impedance hydration sensing, AI guidance and blade recycling in one grooming device. As product manager and human factors researcher, I balanced user value, positioning and feasibility. Testing with eight Gen Z participants rated product understanding 4.7/5, and sustainability features emerged as a real purchase motivator.",
    highlights: [
      "92% of participants identified key controls and 85% found the hydration data understandable.",
      "78% cited blade recycling as a reason to buy, tying sustainability to retention.",
      "Positioned against Gillette Labs, Braun, Panasonic and Philips at a $70–$100 retail target.",
      "Redesigned with a color-coded hydration scale, in-app tooltips, tactile buttons and icons in place of text.",
    ],
    metrics: [
      { label: "Product understanding", value: "4.7/5" },
      { label: "Cited recycling as a purchase driver", value: "78%" },
      { label: "Participants", value: "8" },
    ],

    challenge: {
      paragraphs: [
        "Grooming devices compete on shaving performance. The opportunity was a connected self-care product that helps users understand their skin, with a sustainability story beyond disposable blades. Every feature needed a reason to exist and a price customers would accept.",
      ],
    },
    approach: {
      paragraphs: [
        "Usability testing with eight participants (frequent shavers, tech adopters and eco-conscious users) using a digital prototype and mock hardware, alongside SWOT and competitive analysis.",
      ],
      ratings: [
        { label: "Product understanding", value: "4.7/5" },
        { label: "Interface usability", value: "4.5/5" },
        { label: "Comfort & ergonomics", value: "4.4/5" },
        { label: "Sustainability value", value: "4.6/5" },
        { label: "Likelihood to purchase", value: "4.3/5" },
      ],
      ratingsCaption: "Average ratings, 8 participants, scale 0–5",
    },
    insights: {
      paragraphs: [
        "Users valued hydration feedback but wanted it simpler. Connected products shouldn't expose more data just because sensors can produce it; information has to become understandable, actionable feedback.",
      ],
    },
    outcomes: {
      paragraphs: [
        "The final concept paired the product with a go-to-market plan: influencer-led discovery on TikTok and YouTube, a recycling rewards program, and KPI milestones from click-through and units sold to market share. This was a concept-stage evaluation with a prototype and mock hardware.",
      ],
    },

    tags: ["Product Management", "Human Factors", "Consumer Research", "Competitive Analysis", "Go-to-Market"],
    resources: [
      { label: "View Full Case Study", href: "/pdfs/Hydra-Trim.pdf", type: "case-study" },
      {
        label: "View Project Materials (Google Drive)",
        href: "https://drive.google.com/file/d/1I973FS_n5c4PT0BgAC3NwCzkKdiiBhET/view?usp=drive_link",
        type: "document",
      },
    ],
  },

  /* =========================================================
     ALEXOS 95
  ========================================================= */
  {
    id: "alexos95",
    title: "AlexOS 95: Retro Desktop Portfolio",
    organization: "Personal portfolio, version 1",
    role: "Product Designer & Developer",
    collaboration: "individual",
    timeline: "Oct 2025",
    completed: "2025-10",
    kind: "personal",
    scale: "case-study",
    lab: true,
    disciplines: ["product-strategy", "engineering-systems", "ux-research"],

    description:
      "The previous version of this site: a Windows 95-style portfolio redesigned from expert feedback. Time to find a UX case study fell from 67 to 29 seconds.",
    summary:
      "Feedback from ten UX professionals showed my earlier portfolio read as developer-centric and buried my research work. I treated the redesign as a UX project, using heuristic evaluation, cognitive walkthroughs and benchmarking, then designed and built AlexOS 95 in React and TypeScript. Time to locate a UX case study fell from 67 to 29 seconds.",
    highlights: [
      "Heuristic evaluation found 6 moderate and 2 severe usability issues in the old site.",
      "In a cognitive walkthrough, 60% failed on the first attempt to find a UX research project within 60 seconds.",
      "83% of 12 peers and recruiters preferred the version with a consistent header and subdued accents.",
      "Perceived professionalism rose from 3.1 to 4.6 and narrative clarity from 2.8 to 4.5 (out of 5).",
    ],
    metrics: [
      { label: "Time to find a case study", value: "67s → 29s" },
      { label: "Perceived professionalism", value: "3.1 → 4.6" },
    ],

    challenge: {
      paragraphs: [
        "The old site worked technically but didn't communicate my research identity. Expert reviewers found inconsistent colors, unclear navigation, and too few metrics or artifacts to make outcomes tangible.",
      ],
    },
    approach: {
      paragraphs: ["Four methods, each with a measurable output."],
      bullets: [
        "Heuristic evaluation against Nielsen's ten heuristics",
        "Cognitive walkthroughs simulating recruiter and peer tasks",
        "Expert review interviews (n = 10)",
        "Benchmarking five graduate UX portfolios",
      ],
    },
    insights: {
      paragraphs: [
        "Visitors wanted the story behind each project, visible evidence, and one coherent identity. The Windows 95 desktop became the information architecture: projects open like applications and a taskbar keeps context.",
      ],
      bullets: [
        "Consistent grid, type rhythm and accent palette",
        "Metrics surfaced on every project card",
        "Navigation labels tested with card sorting",
      ],
    },
    outcomes: {
      paragraphs: [
        "Faster discovery and a clearer identity, built in React, TypeScript, Vite and CSS Modules. The current site is its successor. Results come from small peer and recruiter samples, not moderated testing with external recruiters.",
      ],
    },

    tags: ["Product Design", "Heuristic Evaluation", "Frontend Development", "A/B Testing"],
    tools: ["React", "TypeScript", "Vite", "React Router", "CSS Modules"],
    resources: [
      { label: "View Full Case Study", href: "/pdfs/AlexOS%2095.pdf", type: "case-study" },
      { label: "View Source Code on GitHub", href: "https://github.com/icodealittle/retro", type: "code" },
    ],
  },

  /* =========================================================
     ZERO WASTE
  ========================================================= */
  {
    id: "zero-waste",
    title: "Zero Waste: Behavioral UX Experiment",
    role: "UX Researcher & Designer",
    timeline: "2024",
    completed: "2024-12",
    kind: "research-study",
    scale: "brief",
    lab: true,
    disciplines: ["ux-research", "product-strategy", "data-analytics"],

    description:
      "An A/B experiment testing whether interface design could change everyday food-waste behavior, measured through what participants did over five days rather than by stated preference alone.",
    summary:
      "Sustainability interfaces only matter if they change what people do. I designed two high-fidelity Figma concepts and compared them through A/B testing with 10 participants over five days. The study measured behavior, not just preference, and found a 20% increase in adoption of the targeted food-waste reduction habits.",
    highlights: [
      "Two high-fidelity variants compared through A/B testing.",
      "Behavior observed over five days, beyond the first session.",
      "20% increase in adoption of the targeted behaviors.",
    ],
    metrics: [
      { label: "Behavior adoption", value: "+20%" },
      { label: "Participants", value: "10" },
    ],
    challenge: {
      paragraphs: ["Can interface design encourage food-waste reduction, and do stated preferences match what people actually do?"],
    },
    approach: { paragraphs: ["Two Figma concepts, A/B testing with 10 participants, and a five-day behavioral measurement period."] },
    insights: {
      paragraphs: ["An interface can be easy to use without changing behavior, so evaluation should measure outcomes tied to the real problem."],
    },
    outcomes: { paragraphs: ["A 20% increase in adoption of the targeted behaviors, from a small sample over a short period."] },

    tags: ["A/B Testing", "Behavioral UX", "Figma"],
    resources: [],
  },

  /* =========================================================
     HF700 RESEARCH PAPERS (individual)
  ========================================================= */
  {
    id: "lyft",
    title: "Lyft: Cognitive Load & Emotional Design",
    organization: "Bentley University · HF700 Foundations in Human Factors",
    role: "Sole author",
    collaboration: "individual",
    timeline: "May 2025",
    completed: "2025-05",
    kind: "paper",
    scale: "brief",
    lab: true,
    disciplines: ["human-factors", "ux-research"],

    description:
      "A cognitive review of Lyft's ride-booking flow through working memory, cognitive load and emotional regulation, and where the interface pushes too much onto the user's memory.",
    summary:
      "Booking a ride looks simple but taxes working memory, especially under time pressure. Drawing on Baddeley, Sweller and Pessoa, this paper evaluates five points in Lyft's booking flow and recommends making trip state persistently visible so users don't have to remember or re-verify earlier choices.",
    highlights: [
      "Weak confirmation and inconsistent state cues force users to reconstruct earlier decisions.",
      "Similar ride options raise comparison load; grouping and progressive disclosure reduce it.",
      "Clear transition feedback lowers uncertainty when time pressure is high.",
    ],
    metrics: [],
    challenge: { paragraphs: ["Where does Lyft's booking experience ask users to hold information the system could carry for them?"] },
    approach: { paragraphs: ["Literature review across working memory, cognitive load theory, emotion–cognition interaction and trust in automation, applied to five interaction points."] },
    insights: { paragraphs: ["Interfaces that ignore memory and emotional limits raise the risk of error, anxiety and mistrust."] },
    outcomes: { paragraphs: ["Recommendations for persistent confirmation, grouped ride types and visible trip state across screens."] },

    tags: ["Cognitive Load", "Working Memory", "Emotional Design"],
    resources: [{ label: "Read the Paper", href: "/pdfs/Balance_memory.pdf", type: "paper" }],
  },
  {
    id: "mbta",
    title: "MBTA Go: Metacognitive Wayfinding",
    organization: "Bentley University · HF700 Foundations in Human Factors",
    role: "Sole author",
    collaboration: "individual",
    timeline: "Apr 2025",
    completed: "2025-04",
    kind: "paper",
    scale: "brief",
    lab: true,
    disciplines: ["human-factors", "ux-research"],

    description:
      "A design review of how MBTA Go and MBTA.com support, or interrupt, the planning, monitoring and recovery people rely on when navigating transit.",
    summary:
      "Transit apps should help people manage a journey, not just display data. Using metacognitive regulation and executive-function research, this paper reviews MBTA Go and MBTA.com and finds weak progress feedback, limited recovery support and app-to-website jumps that break users' mental model of the trip.",
    highlights: [
      "Clear starting actions and service alerts support goal-setting and adaptation.",
      "Switching from the app to the website interrupts cognitive continuity.",
      "Recommends visible trip status, progress indicators and stronger disruption guidance.",
    ],
    metrics: [],
    challenge: { paragraphs: ["Do MBTA's digital tools help riders know not only what to do next, but whether their plan is working?"] },
    approach: { paragraphs: ["Interface review grounded in Flavell, Nelson & Narens and Miyake's executive-function model, across the home screen, ticket history and commuter rail site."] },
    insights: { paragraphs: ["Wayfinding should be designed as a continuous decision cycle, not a sequence of isolated screens."] },
    outcomes: { paragraphs: ["Metacognitive scaffolding recommendations: preserve context, communicate progress, and support recovery when plans change."] },

    tags: ["Metacognition", "Wayfinding", "Navigation Design"],
    resources: [{ label: "Read the Paper", href: "/pdfs/Metacognitive_Wayfinding.pdf", type: "paper" }],
  },
  {
    id: "figma",
    title: "Figma: Prior Knowledge, Schemas & Mental Models",
    organization: "Bentley University · HF700 Foundations in Human Factors",
    role: "Sole author",
    collaboration: "individual",
    timeline: "Apr 2025",
    completed: "2025-04",
    kind: "paper",
    scale: "brief",
    lab: true,
    disciplines: ["human-factors", "ux-research"],

    description:
      "An analysis of where Figma builds on what users already know and where it asks them to form entirely new mental models, grounded in schema theory.",
    summary:
      "Users never meet an interface with a blank slate. This paper applies schema theory, categorization models and mental models to Figma, finding that layers and repeated controls transfer familiar knowledge well, while component relationships demand new schemas from newcomers. It recommends scaffolding rather than removing complexity.",
    highlights: [
      "Layer hierarchies map onto familiar file-organization schemas.",
      "Component relationships are the main learning barrier for new users.",
      "Recommends contextual explanations, progressive disclosure and onboarding by experience level.",
    ],
    metrics: [],
    challenge: { paragraphs: ["Does Figma support or conflict with users' schema-driven expectations?"] },
    approach: { paragraphs: ["Review of navigation, terminology, hierarchy, components and controls through schema, prototype and exemplar theories."] },
    insights: { paragraphs: ["Expert tools should scaffold users as their mental models grow more sophisticated."] },
    outcomes: { paragraphs: ["Design recommendations for onboarding and progressive disclosure in professional tools."] },

    tags: ["Mental Models", "Schema Theory", "Cognitive Psychology"],
    resources: [{ label: "Read the Paper", href: "/pdfs/Prior_knoweldge.pdf", type: "paper" }],
  },
  {
    id: "linkedin",
    title: "LinkedIn Jobs: Pre-Attentive Perception",
    organization: "Bentley University · HF700 Foundations in Human Factors",
    role: "Sole author",
    collaboration: "individual",
    timeline: "Mar 2025",
    completed: "2025-03",
    kind: "paper",
    scale: "brief",
    lab: true,
    disciplines: ["human-factors", "ux-research"],

    description:
      "How LinkedIn Jobs uses color, contrast, alignment and grouping to steer attention before people consciously read, and where its visual hierarchy competes with itself.",
    summary:
      "Before users read a page, their visual system has already decided what stands out. This paper reviews the biology of pre-attentive processing and applies it to LinkedIn Jobs, finding that blue actions, badges and logos create strong anchors, while dense secondary information and weak feedback slow visual search.",
    highlights: [
      "Blue action elements and notification badges create clear salience.",
      "Company logos and vertical alignment act as scanning anchors.",
      "Recommends stronger contrast and separation for secondary information.",
    ],
    metrics: [],
    challenge: { paragraphs: ["How well does a dense job-search interface support fast, pre-attentive scanning?"] },
    approach: { paragraphs: ["Literature review of early visual processing, applied to color, shape, proximity, alignment, typography and contrast in LinkedIn Jobs."] },
    insights: { paragraphs: ["Contrast, spacing and hierarchy are functional, not decorative: they set how quickly people find information."] },
    outcomes: { paragraphs: ["Targeted recommendations to reduce visual search effort."] },

    tags: ["Visual Perception", "Information Architecture", "Cognitive Science"],
    resources: [{ label: "Read the Paper", href: "/pdfs/Pre_attentive.pdf", type: "paper" }],
  },
];
