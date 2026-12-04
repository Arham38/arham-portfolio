# PHASE 4 — Projects section & case-study pages

Use `src/data/projects.ts` only.

1. `sections/Projects.tsx`: 2-column grid of project cards (1 column on mobile). Card: cover image area (if `cover` missing, render a clean, branded typographic placeholder with project initials and the project type — clearly neutral, not pretending to be a screenshot), title, tagline, status Badge ("In progress" for AuthentixAI), period/type, 4 tech tags (+N), links (Case study, GitHub if present).
2. `pages/ProjectDetail.tsx` at `/projects/:slug`: back link, title, tagline, meta row (period, type, status), cover/gallery (graceful if no images), "Overview", "Key features" (from highlights), "Tech stack" tags, "Links" (GitHub / live if present), previous/next project navigation. Unknown slug -> NotFound.
3. `components/project/*`: ProjectCard, ProjectMeta, TechStack, Gallery (lightbox optional, accessible, lazy-loaded images with width/height to avoid layout shift).
4. Per-page document title/meta using react-helmet-async.

Rules: do not invent features, metrics, screenshots or live links. AuthentixAI must say in progress and that AI pipeline items are planned. Where a `TODO` image/link is missing, hide that element gracefully.
Acceptance: all 4 case-study pages render; links valid; keyboard accessible; no layout shift.
Commit: `feat: projects grid and case study pages`.
