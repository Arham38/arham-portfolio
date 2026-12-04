# PHASE 9 — Deployment & documentation

1. Verify `vercel.json` SPA rewrites and security headers (X-Content-Type-Options, Referrer-Policy, X-Frame-Options, a sensible Content-Security-Policy that still allows self-hosted fonts/images).
2. Write a professional repo `README.md` replacing the starter one: screenshot placeholders (I will add real ones), features, tech stack, run/build/test commands, project structure, how to update content (`src/data`), deployment steps for Vercel (import GitHub repo, framework Vite, build `npm run build`, output `dist`).
3. Add a GitHub Actions workflow `.github/workflows/ci.yml`: install, lint, typecheck, build (Playwright optional).
4. Provide a final checklist for me: GitHub repo name/description/topics suggestions, custom domain steps, adding the live URL to resume + LinkedIn + GitHub profile README.
5. Do NOT deploy for me; give exact commands/steps.

Acceptance: fresh clone -> `npm ci && npm run build` works; CI file valid.
Commit: `docs: readme, ci and deployment config`.
