# Redesign: AlexOS 95 → editorial studio

Branch: `redesign/editorial-studio`. Stack unchanged: React 18, TypeScript, Vite 5, React Router 6, CSS Modules. No new dependencies. `npm run build` (tsc + vite build + `.htaccess` copy) passes.

## Information architecture

| Nav | Route | Notes |
|---|---|---|
| Home | `/` | Hero → Selected work → How I work → Journey → Contact |
| Work | `/portfolio` | Kept as the canonical URL. `/work` redirects here. Filter state lives in `?category=` so filtered views can be shared. |
| — | `/project/:id` | All 11 existing ids unchanged. Unknown ids show a 404 page instead of silently redirecting. |
| About | `/about` | New |
| Lab | `/lab` | New. Experiments, cognitive studies, previous iterations |
| Contact | `/contact` | Kept. The non-functional form was removed (it only faked success). |
| Resume | `/pdfs/Alex_chea_resume.pdf` | Opens in a new tab |

`.htaccess` already rewrites every non-file path to `index.html`, so refreshes and deep links work on Apache for all routes, new ones included.

## Design system

**Colour** (`src/styles/tokens.css`). Light palette exactly as briefed; dark palette selected by system preference or the header toggle (saved in `localStorage`, applied before first paint). Warm (#C5A679) and cool (#A9C7DB) accents are decorative only, never text. Measured contrast: body text 13.8:1, secondary text 5.7:1, brand on background 8.4:1, white on brand 9.2:1, dark-mode secondary 9.2:1. UI borders that carry meaning (secondary buttons, filter chips) use `--color-border-strong` at 3.5:1.

**Type.** Space Grotesk (display), Inter (body/navigation), IBM Plex Mono (metadata, dates, numbers). All sizes use `clamp()`. Long-form text is capped at 68ch.

**Space and grid.** 8px scale (`--space-1` … `--space-16`), 12-column grid (`.grid-12`), 1360px max width, fluid gutters. Radii 2–4px. Almost no shadows; structure comes from hairlines and alignment.

**AlexOS 95 traces.** Mono metadata, `AC/01` project numbering, an `OS/95→26` version tag, a faint engineering grid on project plates, and a terminal-style listing in the Lab.

**Motion.** 150–300ms. Route fade, hover nudges, menu drop. All motion is off under `prefers-reduced-motion`.

## Content model (v2.1)

`src/data/projectData.ts` is the only source of project content. Each project has: overview metadata (role, team, organization, timeline, `completed` as YYYY-MM, disciplines, kind), a 25–40-word `description` for previews, a 40–60-word `summary`, 3–5 `highlights`, headline `metrics`, four sections (`challenge`, `approach`, `insights`, `outcomes`), an optional `contribution` paragraph that separates Alex's work from the team's, and a `resources` list of verified links.

- **Home selection is automatic.** `getFeaturedProjects()` takes the five most recent `scale: "case-study"` projects by `completed`. Set `featured: true` to pin a project or `featured: false` to keep it off the home page.
- **Work page** lists everything newest first, with case studies as cards and papers/experiments as index rows, filtered by six disciplines (`?category=` in the URL).
- **Project numbers** follow recency (01 = newest); previous/next links read "Newer" and "Older".
- New projects: `genai-healthcare-trust-cues` (HF795 survey study, Fall 2026) and `badavas-experiential-learning` (HF775 Badavas Center challenge, Fall 2026). Their documents live in `public/pdfs/` and their slide images in `public/assets/images/projects/` (JPEG) and `optimized/` (WebP).

## Architecture

```
src/
  data/
    projectData.ts     single source of project content, taxonomy and imagery
    profile.ts         experience, education, skills, achievements, contact (moved out of the old Home)
    navigation.ts
  lib/projects.ts      joins data + meta; section order, metrics, link labelling, rating parsing
  hooks/               usePageMeta, useTheme, useActiveSection
  components/
    layout/            Layout, SiteHeader, SiteFooter
    ui/                Button, Icon, SectionHeading, Metrics (StatList, RatingBars), ResponsiveImage, ContactLinks
    case-study/        CaseSection, TableOfContents, Gallery
    ProjectPreview.tsx feature / split / row variants
  pages/               Home, Work, CaseStudy, About, Lab, Contact, NotFound
  styles/              tokens.css, global.css
```

**Adding a project:** add it to `projectData.ts`, then an entry with the same id in `projectMeta.ts` (categories, optional `featuredRank`, `lab`, images). No component changes are needed. A project without a meta entry still renders.

**Case studies** render every non-empty section in a fixed narrative order (overview → research → process → analysis/insights → design → build/prototype → recommendations → outcome), so each project shows only what it has. The paragraph describing Alex's own role is lifted into a "My contribution" callout, marked "within a team" only where the existing text says so. Any subsection whose points all read `Label: x/5` is drawn as a true-zero bar chart (EasePatch usability results); the chart is a real `<table>`.

## Content rules followed

No metrics, quotes, participant counts, outcomes or images were invented. Every number on the site comes from `projectData.ts` or the previous Home/Contact copy. Where the project type or team setup isn't stated in existing content, the field is simply left out. New copy is limited to headings, section intros, the "How I work" summaries and the About "lenses", all grounded in existing project text. Please review those passages in your own voice.

## Performance and accessibility

- Bootstrap Icons CDN (render-blocking) replaced with 12 inline SVG icons.
- All pages except Home are code-split (`React.lazy`).
- EasePatch images and the portrait ship as WebP at 800/1600w (`public/assets/images/optimized/`), with the original files as fallback; 1.8 MB anatomy PNG → 86 KB. Images below the fold lazy-load.
- Skip link, one `h1` per page, landmark labels, `aria-current` on nav/TOC, `aria-pressed` filter buttons with a live result count, visible focus rings, 44px touch targets, keyboard-closable mobile menu, focus moved to `main` on route change.
- Checked with headless Chrome at 1440, 820 and 360px on all 17 routes: no horizontal overflow, no console errors, no failed requests.

## Removed

`Layout.tsx`, `OverlayMenu.tsx`, `Home.tsx`, `Portfolio.tsx`, `Projectdetail.tsx`, `Contact.tsx` (components), and `Contact/Home/Layout/OverlayMenu/Portfolio/Projectdetail.module.css`, `copied.css`, `responsive-utilities.css`, `retro.css`.

## Known limitations

- **Per-page metadata is client-side.** Titles, descriptions and OG tags update in the browser. Crawlers and link-preview bots that don't run JavaScript see the defaults in `index.html`. Fixing that needs prerendering, which is out of scope for this stack constraint.
- **`og:image` is a relative path.** Most platforms need an absolute URL. Set it once the production domain is confirmed.
- **Fonts load from Google Fonts.** Self-hosting would remove a third-party request but needs either font files in `public/` or a `@fontsource` dependency.
- **Welch's** has no public materials; the broken PDF link was removed and the "not publicly available" note kept.
- **Unverified external links:** the Figma deck (EasePatch), Google Drive file (Hydra-Trim) and Vercel prototype (Badavas) could not be opened from the build environment. GitHub repositories and every local PDF were verified.
- **Roles on the two new projects** ("Co-researcher", "Co-researcher & designer") are inferred from team authorship; the source documents don't state individual roles.
- **Hydra-Trim timeline** keeps Nov 2024 – Apr 2025 from the previous data; the case-study PDF says November 2024 – March 2025.
- **Lighthouse** wasn't run in this environment. The usual blockers (render-blocking CSS, oversized images, layout shift from unsized images) are addressed.
- ESLint packages referenced by `eslint.config.js` aren't in `devDependencies`, so lint wasn't run (unchanged from before).
