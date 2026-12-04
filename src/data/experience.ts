import type { Role } from '../types'

export const experience: Role[] = [
  {
    company: 'JAB LEATHER (Client Project)',
    title: 'Freelance Full Stack Developer',
    period: 'Apr 2025 - Present',
    type: 'Freelance',
    bullets: [
      'Built a full-stack e-commerce storefront with a 14-category catalog, dynamic mega menu, size & hex color variant swatches, cart, wishlist, and a unified USD/PKR currency engine.',
      'Developed a 20-screen Shopify-style admin suite (/admin): executive KPI revenue & low-stock dashboard, batch catalog management, 8-section product editor with live Google SERP preview, and dynamic category ordering.',
      'Enforced zero-trust security with Supabase Auth, strict app_metadata.role === admin RBAC, PostgreSQL 15 Row-Level Security (RLS) policies, and an atomic PL/pgSQL create_order RPC (SELECT ... FOR UPDATE locks).',
      'Engineered an Express 5 gateway (Helmet, CORS, tiered rate limiting) with provider-agnostic payments, raw-body HMAC-SHA256 webhooks, processed_webhook_events idempotency, 24h stale-order cleanup, route-level code splitting (940 kB to 443 kB initial bundle), and Vitest, Node, Oxlint & Playwright E2E test suites.',
    ],
    stack: [
      'React 19',
      'Vite 8',
      'Tailwind CSS 4',
      'Node.js',
      'Express 5',
      'Supabase',
      'PostgreSQL',
      'Vitest',
      'Playwright',
      'Oxlint',
    ],
    link: 'https://github.com/Arham38/JABLEATHER',
  },
]
