/* =============================================================
   Profile content: identity, contact, experience, education,
   skills and achievements. Moved here from the old Home
   component so that Home, About and Contact share one source.
   ============================================================= */

export interface ContactLink {
  id: "email" | "linkedin" | "github";
  label: string;
  display: string;
  href: string;
}

export interface Experience {
  role: string;
  organization: string;
  period: string;
  details: string;
  /** Which of the three practice areas this role most informs. */
  area: PracticeAreaId;
}

export interface Education {
  institution: string;
  credential: string;
  period: string;
  note?: string;
  status?: "In progress" | "Completed";
}

export interface Achievement {
  text: string;
}

export type PracticeAreaId = "research" | "engineering" | "strategy";

export interface PracticeArea {
  id: PracticeAreaId;
  index: string;
  title: string;
  summary: string;
  skills: string[];
  /** Real projects that demonstrate the area, with the specific evidence. */
  evidence: { projectId: string; note: string }[];
}

export const person = {
  name: "Alex Chea",
  location: "Greater Boston Area (Lowell/Waltham), MA",
  availability: "Available for opportunities",
  openTo: [
    "Product Manager",
    "Product Designer",
    "UX / Human Factors Engineer",
    "UX Researcher",
    "Human Factors Specialist",
    "Human-Centered AI Researcher / Designer",
    "Design Strategist",
    "Data Strategist",
    "Analytics Lead",
  ],
};

export const contactLinks: ContactLink[] = [
  {
    id: "email",
    label: "Email",
    display: "cheasoumeng@gmail.com",
    href: "mailto:cheasoumeng@gmail.com",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    display: "linkedin.com/in/soumengchea",
    href: "https://www.linkedin.com/in/soumengchea/",
  },
  {
    id: "github",
    label: "GitHub",
    display: "github.com/icodealittle",
    href: "https://github.com/icodealittle?tab=repositories",
  },
];

export const documents = {
  resume: { label: "Resume", href: "/pdfs/Alex_chea_resume.pdf" },
  deck: { label: "Portfolio deck", href: "/pdfs/Alex_Chea_Portfolio.pdf" },
  portfolioPdf: { label: "Full portfolio (PDF)", href: "/pdfs/Portfolio.pdf" },
};

export const experience: Experience[] = [
  {
    role: "Student Intern, Division for Family Health Data & Analytics",
    organization: "Massachusetts Department of Public Health",
    period: "Feb 2026 – Jun 2026",
    area: "strategy",
    details:
      "Designed a REDCap-based workflow supporting six public health programs by translating stakeholder needs into structured intake, ownership, validation, and delivery processes. Evaluated workflow bottlenecks, defined lifecycle states and validation controls, and documented implementation requirements to improve consistency and traceability across teams.",
  },
  {
    role: "Digital Content & Analytics Intern",
    organization: "Bentley University: University Communications & Marketing",
    period: "Aug 2025 – May 2026",
    area: "engineering",
    details:
      "Analyzed digital product and campaign performance using Excel and Power BI to identify engagement trends, performance gaps, and opportunities for improvement. Combined quantitative findings with qualitative feedback to develop recommendations that supported stakeholder decision-making and digital communication strategy.",
  },
  {
    role: "Accounting Research Assistant",
    organization: "Bentley University",
    period: "Nov 2025 – Feb 2026",
    area: "engineering",
    details:
      "Developed a GitHub API data pipeline that processed more than 3 million records for accounting research. Built multi-stage matching, validation, and documentation workflows to improve data quality, reduce manual review, and support scalable downstream analysis.",
  },
  {
    role: "Data Engineer, Contract",
    organization: "UCare Pharmacy",
    period: "Jun 2023 – Aug 2024",
    area: "engineering",
    details:
      "Built and automated Python-based reporting workflows for pharmacy operations, reducing manual effort by approximately 40%. Investigated recurring data discrepancies through stakeholder requirements, monitoring, and root-cause analysis while strengthening validation controls and reporting reliability.",
  },
  {
    role: "UX Consultant, Contract",
    organization: "Dawn Café",
    period: "Feb 2023 – Jul 2023",
    area: "research",
    details:
      "Evaluated the digital ordering and onboarding experience through structured interviews and workflow walkthroughs, identifying eight usability issues across three customer journeys. Translated those findings into mobile experience improvements associated with 20% higher engagement and 15% growth in online orders.",
  },
  {
    role: "UX Designer Extern",
    organization: "Innsure, Inc.",
    period: "Feb 2022 – May 2022",
    area: "research",
    details:
      "Designed high-fidelity Figma prototypes for climate-risk analysts as part of a four-person design team. Used customer journey mapping, human-centered design, and usability testing to translate user needs into interface concepts for specialized insurance and climate-risk workflows.",
  },
  {
    role: "Student Recruitment Ambassador",
    organization: "Northeastern University – Khoury College of Computer Sciences",
    period: "Apr 2021 – Aug 2022",
    area: "strategy",
    details:
      "Supported prospective students through one-on-one conversations, program presentations, and admissions-related outreach. Helped applicants understand the Align program, graduate computer science pathways, and the transition into computing from non-technical academic backgrounds.",
  },
];

export const education: Education[] = [
  {
    institution: "Bentley University",
    credential: "MBA and MS in Human Factors in Information Design",
    period: "Jan 2025 – Dec 2026 (expected)",
    status: "In progress",
    note: "Merit Scholar",
  },
  {
    institution: "Northeastern University",
    credential: "MS in Computer Science, Khoury College of Computer Sciences",
    period: "Sep 2019 – Aug 2022",
    note: "Focus on data science, machine learning, and human-centered AI. Ruth Marie & Align Scholarships.",
    status: "Completed",
  },
  {
    institution: "University of Massachusetts Lowell",
    credential: "BA in Political Science, Minor in French, Cum Laude",
    period: "Sep 2015 – Feb 2019",
    note: "Dean's List, multiple semesters. Pi Sigma Alpha and Pi Delta Phi honor societies.",
    status: "Completed",
  },
];

export const achievements: Achievement[] = [
  { text: "Merit Scholar – Bentley University" },
  { text: "Ruth Marie & Align Scholarships – Northeastern University" },
  { text: "UXPA Member" },
  { text: "Cum Laude Graduate – UMass Lowell" },
  { text: "Dean's List – Multiple Semesters" },
  {
    text: "National Honors: Pi Sigma Alpha (National Political Science Honors Society), Pi Delta Phi (National French Honors Society)",
  },
  { text: "Dean Nina Coppens Endowed Scholarship Fund – UMass Lowell (Sep 2017)" },
  { text: "Charles E. Goodell Endowed Scholarship Fund – UMass Lowell (Sep 2016)" },
];

export const practiceAreas: PracticeArea[] = [
  {
    id: "research",
    index: "01",
    title: "Research & Human Factors",
    summary:
      "I start by watching how people actually reason, hesitate and recover. Moderated sessions, interviews and usability testing tell me where comprehension breaks down before anyone decides what to build.",
    skills: [
      "Moderated usability testing",
      "Stakeholder interviews",
      "Mixed-methods research",
      "Research synthesis",
      "A/B testing",
      "Journey & workflow mapping",
      "Cognitive psychology",
    ],
    evidence: [
      { projectId: "healthcare-ai", note: "5 moderated sessions on comprehension and calibrated trust in healthcare AI" },
      { projectId: "easepatch", note: "Usability testing with 10 participants on comfort, feedback clarity and confidence" },
      { projectId: "genai-healthcare-trust-cues", note: "Mixed-methods survey of 15 adults on which cues make AI health advice trustworthy" },
    ],
  },
  {
    id: "engineering",
    index: "02",
    title: "Engineering & Data",
    summary:
      "A computer science background means I can prototype the idea, build the pipeline and test where the system fails. I treat technical architecture as part of the experience, not a hand-off after it.",
    skills: [
      "React & TypeScript",
      "JavaScript & Node.js",
      "Python",
      "SQL",
      "APIs & data pipelines",
      "Power BI & Excel",
      "Data validation",
    ],
    evidence: [
      { projectId: "whisk-whisper", note: "Voice prototype on Node.js, Express and OpenAI Voice, with documented failure cases" },
      { projectId: "alexos95", note: "Designed and built this site in React, TypeScript and Vite" },
    ],
  },
  {
    id: "strategy",
    index: "03",
    title: "Product & Business Strategy",
    summary:
      "Research only matters if it changes a decision. I connect findings to pricing, positioning, phased roadmaps and adoption plans that an organization can realistically act on.",
    skills: [
      "Product management",
      "Competitive positioning",
      "Roadmapping",
      "Adoption & change strategy",
      "Requirements gathering",
      "KPI definition",
      "Stakeholder alignment",
    ],
    evidence: [
      { projectId: "welchs-ai", note: "Phased generative-AI adoption plan from 12 interviews across 3 departments" },
      { projectId: "hydratrim", note: "Positioning against premium competitors at a $70–$100 target price" },
      { projectId: "badavas-experiential-learning", note: "Service recommendation and prototype from interviews with 8 professors" },
    ],
  },
];

/** Skill groups carried over from the previous resume widget. */
export const skillGroups: { title: string; skills: string[] }[] = [
  {
    title: "Research",
    skills: ["User Research", "Usability Testing", "Stakeholder Interviews", "Mixed-Methods Research", "Research Synthesis", "User Journey Mapping", "Workflow Walkthroughs", "A/B Testing"],
  },
  {
    title: "Design",
    skills: ["Figma", "High-Fidelity Prototyping", "Wireframing", "Interaction Design", "Information Architecture", "User Flows", "Human-Centered Design", "Systems Thinking"],
  },
  {
    title: "Data",
    skills: ["Python", "SQL", "Excel", "Power BI", "Google Analytics", "Data Visualization", "Behavioral Analytics", "Data Validation"],
  },
  {
    title: "Development",
    skills: ["React", "TypeScript", "JavaScript", "HTML/CSS", "Node.js", "Git/GitHub", "APIs", "Vite"],
  },
  {
    title: "Product & collaboration",
    skills: ["Agile Development", "Product Management", "Requirements Gathering", "Workflow Mapping", "Backlog Prioritization", "Stakeholder Collaboration", "Cross-Functional Collaboration", "Research Documentation"],
  },
];

/** The bio, in Alex's own words from the previous home page. */
export const bio: string[] = [
  "I’m a product designer and UX researcher who works at the intersection of human-centered design, technology, and data. I hold a Master’s in Computer Science from Northeastern University, with a focus on data science, machine learning, and human-centered AI, and I’m currently pursuing an MBA and MS in Human Factors in Information Design at Bentley University. This combination helps me approach product problems from both the human and technical sides, from understanding user behavior to evaluating feasibility and business impact.",
  "My work spans healthcare, AI-enabled products, digital experiences, and analytics. I’ve conducted user research and usability studies, mapped complex workflows, designed and tested interactive prototypes, built data pipelines processing more than 3 million records, and automated reporting workflows that reduced manual effort by approximately 40%. Across these projects, I focus on turning complex user and stakeholder needs into clearer experiences, better product decisions, and measurable improvements.",
  "I’m especially interested in products where technology has to work well for real people, particularly in healthcare, AI, and other complex systems. My approach combines research, systems thinking, prototyping, analytics, and technical collaboration to understand the problem before deciding what should be built.",
];

export interface Lens {
  title: string;
  body: string;
  /** Experience or project that grounds the lens. */
  grounding: string;
}

/** How each part of the background shapes the way problems get solved. */
export const lenses: Lens[] = [
  {
    title: "Computer science & engineering",
    body: "I can read the system I’m designing for. That changes the questions I ask: what state is the product in, where can it fail, and what will it cost to build.",
    grounding: "MS Computer Science, Northeastern · Whisk & Whisper prototype · this site",
  },
  {
    title: "Human factors & UX research",
    body: "I look for the moment where understanding breaks: hesitation, workarounds, misplaced trust. Those moments are usually where the product problem actually is.",
    grounding: "MS Human Factors, Bentley · Healthcare AI study · EasePatch usability testing",
  },
  {
    title: "Product design & strategy",
    body: "Every feature needs a reason to exist. I connect user value to positioning, pricing and a roadmap so a concept can survive contact with a business.",
    grounding: "Hydra-Trim (L'Oréal Brandstorm) · EasePatch (Sanofi)",
  },
  {
    title: "Data analytics",
    body: "Quantitative evidence keeps research honest, and qualitative evidence explains the numbers. I use both, and I care about whether the data pipeline itself can be trusted.",
    grounding: "3M-record research pipeline · Power BI analytics · pharmacy reporting automation",
  },
  {
    title: "Business & organizational decisions",
    body: "Adoption is a workflow, training and governance problem as much as a technology one. I design recommendations that a real organization can phase in and measure.",
    grounding: "Welch's AI adoption · MA Department of Public Health workflow · MBA, Bentley",
  },
];
