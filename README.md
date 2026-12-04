# Muhammad Arham — Developer Portfolio

Personal portfolio for **Muhammad Arham**, a final-year Software Engineering student (BSSE) at the University of Central Punjab and Full Stack / MERN Stack Developer.

## Features

- **Minimal Single-Column Layout:** Centered `720px` reading width with a fading dot-grid header strip, generous whitespace, and crisp typography (`Inter Variable` + `JetBrains Mono Variable`).
- **Light-First Theme with Dark Mode:** Defaults to light mode, switches cleanly between light/dark via the floating dock, and persists preference in `localStorage` with an inline pre-paint script to prevent flash.
- **Floating Bottom Dock:** Fixed glassmorphic macOS-style dock with proximity hover magnification, quick anchors (`Home`, `Projects`), social links (`GitHub`, `LinkedIn`, `Email`), and theme toggle—visible across all routes.
- **Interactive Sections:**
  - **About:** Concise summary with underlined key engineering highlights.
  - **Education:** Degree, CGPA, dates, and relevant coursework.
  - **Work Experience:** Expandable Framer Motion accordion for freelance full-stack work.
  - **Skills:** 20 technology pill badges with icons and staggered scroll entrance.
  - **Projects & Case Studies (`/projects/:slug`):** 8 projects in a responsive 2-column grid with `16:9` previews, loading skeletons, gradient fallbacks, dedicated detail pages, and an animated keyboard-accessible gallery lightbox.
  - **Contact:** Overlapping-pill card with direct `LinkedIn`, `Email` (plus clipboard copy toast), `GitHub`, and phone links.
- **SEO & Accessibility:** Per-route Open Graph / Twitter metadata, canonical URLs, JSON-LD `Person` schema, `sitemap.xml`, `robots.txt`, skip link, `prefers-reduced-motion` support, and `@axe-core/playwright` verification.

## Tech Stack

- **Core:** React 18, TypeScript (strict), Vite, React Router v6
- **Styling & Icons:** Tailwind CSS, `lucide-react`, `react-icons`, `@fontsource-variable/inter`, `@fontsource-variable/jetbrains-mono`
- **Motion & SEO:** Framer Motion, `react-helmet-async`
- **Testing & Quality:** Playwright E2E, `@axe-core/playwright`, ESLint, Prettier

## Getting Started

```bash
npm ci
npm run dev
```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite development server |
| `npm run build` | Typecheck and build production bundle to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across all TypeScript/TSX files |
| `npm run typecheck` | Run strict `tsc --noEmit` check |
| `npm run format` | Format codebase with Prettier |
| `npm run test:e2e` | Run Playwright smoke and `axe-core` tests |

## Project Structure

```text
├── .github/workflows/ci.yml   # GitHub Actions CI (lint, typecheck, build)
├── public/                    # Static assets, favicons, OG image, robots.txt, sitemap.xml
├── src/
│   ├── components/
│   │   ├── layout/            # Layout, Dock, Footer, Seo, SkipToContent
│   │   ├── project/           # ProjectCard, ProjectMeta, TechStack, Gallery
│   │   ├── sections/          # Hero, About, Education, Experience, Skills, Projects, Contact
│   │   └── ui/                # Badge, BlurFade, Button, Container, Tag
│   ├── data/                  # Single source of truth (profile, experience, skills, projects)
│   ├── hooks/                 # useTheme
│   ├── lib/                   # cn, seo helpers
│   ├── pages/                 # Home, ProjectDetail, NotFound
│   ├── styles/                # globals.css (CSS theme tokens + dot-grid utility)
│   └── types/                 # Shared TypeScript interfaces
├── tests/e2e/                 # Playwright + axe-core smoke tests
└── vercel.json                # SPA rewrite + security headers
```

## Updating Content

All portfolio copy, links, and project entries are separated from UI components inside `src/data/`:

- `src/data/profile.ts` — Name, title, bio summary, contact links, avatar, and education
- `src/data/experience.ts` — Work experience entries and bullet points
- `src/data/skills.ts` — Skill badge list (`skillPillNames`)
- `src/data/projects.ts` — Project cards, case-study highlights, links, cover images, and galleries

## Deploying on Vercel

1. Push to GitHub (`main` branch).
2. In [Vercel](https://vercel.com/new), import `Arham38/arham-portfolio`.
3. Confirm settings:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. *(Optional)* Add environment variable `VITE_SITE_URL` set to your production domain (e.g., `https://arham-portfolio.vercel.app`) for canonical and Open Graph URLs.
5. Click **Deploy**. `vercel.json` handles client-side SPA rewrites and security headers automatically.
