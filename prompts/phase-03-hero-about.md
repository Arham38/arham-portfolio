# PHASE 3 — Hero & About

Build `src/components/sections/Hero.tsx` and `About.tsx`, compose them in `pages/Home.tsx`. Use only `src/data/profile.ts`.

Hero:
- Availability pill (from profile.availability) with a small static green dot.
- H1: name. Subtitle: "MERN Stack Developer · Full Stack Developer". One concise paragraph (shorten profile.summary to 2 sentences max without changing facts).
- CTAs: "View projects" (primary, scrolls to #projects), "Download resume" (secondary, /Muhammad_Arham.pdf, download attribute), icon links GitHub + LinkedIn + Email.
- Right/visual side: a clean, real "Core stack" panel — grouped tech labels (MongoDB, Express, React, Node.js, TypeScript, PostgreSQL/Supabase, Playwright). NO fake dashboard, NO fake stats, NO fake terminal output, NO avatar placeholder. Subtle radial glow <6% opacity at most.
- Stacks vertically on mobile; hero must fit above the fold at 1440x800 and 390x844.

About:
- Left: 2 short paragraphs derived strictly from profile.summary and docs/CONTENT.md (what I build, how I work: secure, tested, scalable).
- Right: Education card (UCP, BSSE, CGPA, dates, coursework as tags) and a location line.

Motion: single fade/rise on enter, once; reduced-motion safe.
Acceptance: looks like a polished professional SaaS-style page, no generic template feel; Lighthouse a11y >= 95.
Commit: `feat: hero and about sections`.
