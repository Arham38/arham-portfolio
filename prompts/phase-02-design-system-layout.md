# PHASE 2 — Design system primitives & layout shell

Follow docs/DESIGN_SYSTEM.md exactly. Clean, restrained, professional — NOT flashy.

Build:
1. `src/components/ui`: Button (primary/secondary/ghost, as link or button, sizes), Tag (mono), Badge (e.g. "In progress"), Card, SectionHeading (eyebrow + title + optional description), Container.
2. `src/components/layout`: Navbar (sticky, blur, border-bottom, anchor links with active-section highlight, Resume button, theme toggle, accessible mobile menu), Footer, ThemeToggle (system default, persisted in localStorage, no flash on load via inline script in index.html), SkipToContent link.
3. `src/hooks`: useTheme, useActiveSection (IntersectionObserver).
4. Layout wrapper used by all routes. Smooth scroll with scroll-margin-top for sticky nav (respect reduced motion).
5. A temporary `/design` route (dev only) that shows all primitives in light/dark for review.

Rules: all text from `src/data`, no hard-coded copy except UI labels (nav items). Focus rings visible, AA contrast.
Acceptance: light/dark toggle works with no flash; nav works on mobile; keyboard accessible.
Commit message: `feat: design system primitives and layout shell`.
