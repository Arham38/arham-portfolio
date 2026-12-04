# DESIGN SYSTEM — clean, professional, recruiter-friendly

Reference feel: Linear, Vercel, Stripe, Resend. Calm, typographic, lots of whitespace. Content first.

## Layout
- Single-page home with anchored sections + separate case-study pages `/projects/:slug`.
- Max content width 1120px (prose 680px). 12-col grid. Section padding 96px desktop / 64px mobile.
- Sticky top nav (blur background, 1px bottom border): Name/logo left; About, Projects, Experience, Skills, Contact right; theme toggle; "Resume" button. Mobile: slide-down menu.

## Color (CSS variables, light + dark, default = system)
Light: bg #FFFFFF, surface #F8FAFC, border #E2E8F0, text #0F172A, muted #475569, accent #2563EB (hover #1D4ED8), accent-soft #EFF6FF
Dark:  bg #0B0F14, surface #111827, border #1F2937, text #E5E7EB, muted #9CA3AF, accent #60A5FA (hover #93C5FD), accent-soft #0F1B2D
One accent only. No gradients except an extremely subtle radial glow behind hero (<6% opacity). No neon, no glassmorphism cards, no emoji icons.

## Typography
- Inter (UI/body) + JetBrains Mono (only small labels: dates, tech tags). Self-host via @fontsource.
- Scale: h1 56/60 (mobile 36), h2 32, h3 20, body 16/28, small 14. Weights 400/500/600. Tight letter-spacing on headings (-0.02em).

## Components
- Buttons: primary (accent fill), secondary (border), ghost. 40px height, radius 8px, clear focus ring (2px accent, 2px offset).
- Cards: surface bg, 1px border, radius 12px, hover: border-color accent at 40% + 2px translateY. No heavy shadows.
- Tags: mono 12px, border, radius 6px.
- Icons: lucide-react only, 16–20px, stroke 1.75.
- Timeline for experience: thin vertical line, dot per role.

## Motion
Framer Motion: fade+8px rise on section enter, 200–300ms ease-out, once. Nothing looping. Respect prefers-reduced-motion.

## Section order & content rules
1. Hero: name, title line, 1–2 sentence summary, availability pill ("Open to Full Stack / MERN internships"), CTAs (View projects, Download resume, GitHub, LinkedIn). Right side: NO fake dashboard; use a small, real "Tech I use" grid of logos/labels or a clean code-style card showing the real stack.
2. About: summary paragraph + education card (UCP, BSSE, CGPA, dates) + location.
3. Featured Projects: 4 cards (JAB LEATHER, CodeCraft Academy, SME ERP, AuthentixAI w/ "In progress" badge). Each: cover, title, 1-line value, 3–4 tech tags, links.
4. Experience: freelance role timeline with 4–5 bullets.
5. Skills: grouped lists (no percentage bars).
6. Contact: email (mailto), LinkedIn, GitHub, resume. No backend form unless approved.
7. Footer: name, year, links.
