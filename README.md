# Muhammad Arham — Portfolio

Professional developer portfolio (MERN / Full Stack). Built with React + Vite + TypeScript + Tailwind CSS.

## How to use this starter (phase by phase)
1. `git init` in this folder, first commit: "chore: portfolio starter kit".
2. Open the folder in **Gemini Antigravity**.
3. Open `prompts/` and paste prompts in order: `phase-00` -> `phase-09`.
   Do NOT skip ahead. Review the result in the browser after every phase, then commit.
4. Source of truth for all text: `docs/CONTENT.md` and `src/data/*.ts` (taken from the resume — nothing invented).

## Folder structure
```
.agent/rules/        Antigravity workspace rules (always-on instructions)
GEMINI.md            Project rules for Gemini
docs/                CONTENT, DESIGN_SYSTEM, ARCHITECTURE, QA_CHECKLIST
prompts/             phase-00 ... phase-09 prompts
public/              resume PDF, images, og image
src/
  components/        layout/ sections/ ui/ project/
  pages/             Home, ProjectDetail, NotFound
  data/              profile.ts projects.ts experience.ts skills.ts
  hooks/ lib/ styles/ types/
tests/e2e/           Playwright smoke tests
```

## Things YOU must fill in (real, not dummy)
- Real screenshots of each project -> `public/images/projects/<slug>/` (cover.png, 2-4 more)
- Live URLs where available (see `src/data/projects.ts` -> `links`)
- A professional photo (optional) -> `public/images/profile.jpg`
- Confirm: is the phone number to be public? (default: email + LinkedIn + GitHub only)
