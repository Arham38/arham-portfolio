# Project rules (read before every task)

You are building the professional portfolio of Muhammad Arham, a final-year BSSE student and MERN/Full Stack developer targeting internships. Audience: recruiters, hiring managers, senior engineers who skim in 30–60 seconds.

## Non-negotiables
1. **No fabricated content.** All facts come from `docs/CONTENT.md` and `src/data/*`. No fake metrics, fake testimonials, fake companies, fake GitHub stats, no lorem ipsum, no placeholder avatars pretending to be real. If something is missing, leave a clearly-marked `TODO` in data and render the section gracefully without it.
2. **Clean, industry-standard UI.** Think Linear / Vercel / Stripe docs level restraint. NOT a flashy neon/glassmorphism/"hacker" template. Follow `docs/DESIGN_SYSTEM.md` exactly.
3. **Honesty about status.** AuthentixAI is in progress; Grad-CAM and the AI pipeline are *planned*. Always label it "In progress".
4. Stack: React 18 + Vite + TypeScript (strict) + Tailwind CSS + React Router + Framer Motion (subtle only). No UI kit bloat.
5. Accessibility: semantic HTML, visible focus states, AA contrast, keyboard navigable, `prefers-reduced-motion` respected, alt text on all images.
6. Performance: Lighthouse >= 95 on Performance/Accessibility/Best Practices/SEO. Lazy-load images, no heavy libraries.
7. Code quality: small typed components, data separated from UI, no inline magic strings, ESLint + Prettier clean, no `any`.
8. Work only on the current phase. Do not redesign earlier phases unless asked. At the end of each phase: list changed files, how to run, and a suggested commit message.
