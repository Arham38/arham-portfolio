# PHASE 7 — Responsive polish, accessibility, SEO

1. Review at 360, 390, 768, 1024, 1440 widths; fix spacing/overflow; consistent vertical rhythm (96/64px sections).
2. Light + dark: verify AA contrast on every text/background pair; fix any weak muted text.
3. Motion pass: ensure only subtle enter animations; add `prefers-reduced-motion` handling globally.
4. Accessibility: heading hierarchy (one h1), landmarks, skip link, focus order, aria-current on active nav item, alt text, no color-only meaning.
5. SEO: per-route title/description, canonical, Open Graph + Twitter tags, JSON-LD `Person` schema (name, jobTitle, url, sameAs: GitHub, LinkedIn, alumniOf UCP), `robots.txt`, `sitemap.xml` (home + 4 project pages), favicon set (simple monogram "MA"), `public/images/og/og.png` (1200x630, clean typographic card with name + title).
6. Performance: font-display swap, preload main font, lazy-load images, code-split ProjectDetail route, remove unused deps.

Acceptance: Lighthouse mobile >= 95 in all four categories; no console warnings.
Commit: `feat: responsive, a11y and seo polish`.
