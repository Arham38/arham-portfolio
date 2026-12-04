# PHASE 5 — Experience, Skills & Education polish

Use `src/data/experience.ts` and `src/data/skills.ts`.

1. `sections/Experience.tsx`: vertical timeline (thin line + dot). Role card: title, company, period, type badge, 4 bullets, stack tags, link to repo. Bullets keep the resume's facts; you may tighten wording, not change meaning.
2. `sections/Skills.tsx`: grouped cards in a responsive grid (group title + tag list). NO percentage bars, NO star ratings, NO "years" claims. Optional filter-free, simple, scannable.
3. Add a compact "What I focus on" strip under Skills with 3 items derived from the resume: Secure by default (JWT, RBAC, RLS, Helmet, rate limiting), Tested (Jest, Vitest, Supertest, Playwright), Full-stack delivery (React -> Node/Express -> MongoDB/PostgreSQL).
4. Ensure section order on Home: Hero, About, Projects, Experience, Skills, Contact; ids match Navbar anchors and active-section highlighting works.

Acceptance: skimmable in under 30 seconds; consistent spacing rhythm with earlier sections.
Commit: `feat: experience and skills sections`.
