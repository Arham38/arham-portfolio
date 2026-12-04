# PHASE 1 — Project scaffold & tooling

Follow GEMINI.md. Initialize the app IN THE CURRENT FOLDER (do not create a nested folder, do not delete existing docs/, prompts/, src/data, src/types, public/, .agent/, GEMINI.md).

Tasks:
1. Create Vite + React + TypeScript project config here (package.json, vite.config.ts, tsconfig with strict, index.html, src/main.tsx, src/App.tsx).
2. Install: react-router-dom, framer-motion, lucide-react, @fontsource-variable/inter, @fontsource-variable/jetbrains-mono, react-helmet-async, clsx, tailwind-merge; dev: tailwindcss, postcss, autoprefixer, eslint (+ typescript/react plugins), prettier, prettier-plugin-tailwindcss, @playwright/test.
3. Configure Tailwind to read CSS variables from docs/DESIGN_SYSTEM.md (colors: bg, surface, border, text, muted, accent, accent-soft; fontFamily sans/mono; container 1120px). Put tokens in src/styles/globals.css with light + dark (`[data-theme='dark']`).
4. Setup path alias `@/` -> `src/`. Add lib/cn.ts helper (clsx + tailwind-merge).
5. Setup React Router with routes: `/` (Home), `/projects/:slug` (ProjectDetail), `*` (NotFound) — pages can be simple placeholders using real data titles.
6. Add npm scripts: dev, build, preview, lint, format, typecheck, test:e2e.
7. Add .env.example (empty), vercel.json with SPA rewrite.

Acceptance: `npm run dev` shows a blank styled page with route navigation working; `npm run build`, `lint`, `typecheck` pass.
Finish with: files changed, run instructions, commit message `chore: scaffold vite react ts tailwind`.
