# ARCHITECTURE
- Vite + React 18 + TypeScript strict. React Router v6 (`/`, `/projects/:slug`, `*`).
- Data in `src/data/*.ts` (typed via `src/types`). UI components receive data via props; no hard-coded text in components.
- Sections in `src/components/sections`, layout (Navbar, Footer, Container, ThemeToggle) in `layout`, primitives (Button, Tag, Card, Badge) in `ui`.
- Theme: `data-theme` attribute on <html>, persisted in localStorage, defaults to system.
- SEO: react-helmet-async or Vite plugin for per-route title/meta; JSON-LD Person schema; sitemap.xml, robots.txt, og image.
- Deploy: Vercel (SPA rewrite to index.html).
