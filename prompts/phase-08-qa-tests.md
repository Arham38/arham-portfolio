# PHASE 8 — QA & automated tests

1. Go through docs/QA_CHECKLIST.md item by item and fix everything that fails. Report results as a table (item, pass/fail, fix).
2. Fact-check: compare every visible text on the site with docs/CONTENT.md. Remove or correct anything not supported by the resume. Report discrepancies.
3. Playwright smoke tests in `tests/e2e/` (chromium + mobile viewport): home renders h1 with name; nav anchors scroll to sections; theme toggle persists after reload; each project card opens its case study; unknown route shows NotFound; resume link returns 200; no console errors; basic axe-core accessibility check if you can add @axe-core/playwright.
4. Add `npm run test:e2e` and make it pass.
5. Run lint, typecheck, build.

Acceptance: all tests green, zero lint/type errors.
Commit: `test: e2e smoke tests and QA fixes`.
