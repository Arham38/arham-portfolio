import type { Role } from '../types'
export const experience: Role[] = [
  {
    company: 'JAB LEATHER (Client Project)',
    title: 'Freelance Full Stack Developer',
    period: 'Apr 2025 – Present',
    type: 'Freelance',
    bullets: [
      'Built a full-stack e-commerce platform for a leather goods store with a 14-category catalog, product variants (size, color), cart, wishlist, checkout, and a USD/PKR currency engine.',
      'Developed a Shopify-style admin suite: KPI dashboard, product catalog with bulk actions, 8-section product editor with SEO preview, and order management.',
      'Implemented Supabase Auth, admin-only RBAC, and PostgreSQL Row-Level Security (RLS) policies to protect customer data and enforce access restrictions.',
      'Designed a provider-agnostic payment layer with server-side price validation and HMAC webhook verification; tested with Vitest and Playwright E2E.',
    ],
    stack: ['React.js', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'Supabase'],
    link: 'https://github.com/Arham38/JABLEATHER',
  },
]
