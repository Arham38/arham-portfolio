import type { Project } from '../types'

// TODO(owner): add live URLs + real screenshots in public/images/projects/<slug>/
export const projects: Project[] = [
  {
    slug: 'codecraft-academy',
    title: 'CodeCraft Academy: Bootcamp LMS',
    status: 'completed',
    tagline:
      'Cohort-based LMS for live bootcamps: course catalog, enrollment approval, PKR payment verification ledger, attendance, quizzes, assignments and gradebook. Includes JWT auth, RBAC, anti-cheat quizzes and presigned-URL cloud uploads.',
    period: 'Oct 2026',
    type: 'Personal project',
    stack: [
      'React.js',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Jest',
      'Playwright',
    ],
    highlights: [
      'Course catalog, enrollment approval, PKR payment verification ledger, attendance, quizzes, assignments, gradebook',
      'JWT auth (bcrypt), RBAC middleware, Zod validation, Helmet, rate limiting',
      'Time-based meeting join windows with automated attendance',
      'Anti-cheat quizzes: randomized questions, time limits, answer masking; rubric-graded assignments with late penalties',
      'Presigned-URL cloud storage for uploads; Jest, Supertest and Playwright E2E tests',
    ],
    links: { github: 'https://github.com/Arham38/LMS' },
  },
  {
    slug: 'jab-leather',
    title: 'JAB LEATHER E-commerce',
    status: 'completed',
    tagline:
      'Full-stack e-commerce platform with admin suite, USD/PKR currency engine, Supabase Auth, RLS and secure payment layer.',
    period: 'Apr 2025 - Present',
    type: 'Client project',
    stack: [
      'React.js',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'Supabase',
      'Vitest',
      'Playwright',
    ],
    highlights: [
      '14-category catalog, product variants (size, color), cart, wishlist, checkout, USD/PKR currency engine',
      'Admin suite: KPI dashboard, bulk actions, 8-section product editor with SEO preview, order management',
      'Supabase Auth, admin-only RBAC, PostgreSQL Row-Level Security policies',
      'Provider-agnostic payment layer, server-side price validation, HMAC webhook verification',
    ],
    links: { github: 'https://github.com/Arham38/JABLEATHER' },
  },
  {
    slug: 'sme-erp',
    title: 'SME ERP System',
    status: 'completed',
    tagline:
      'Modular ERP web app with 8 business modules (Inventory, Sales, Finance), 40+ RESTful APIs with full CRUD and RBAC.',
    period: 'Jan 2024 - Apr 2024',
    type: 'Academic project',
    stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Mongoose', 'bcrypt', 'Postman'],
    highlights: [
      '8 business modules including Inventory, Sales and Finance',
      '40+ RESTful APIs with full CRUD and Role-Based Access Control',
      'Mongoose models with schema validation and bcrypt password hashing; endpoints tested in Postman',
    ],
    links: {},
  },
  {
    slug: 'authentixai',
    title: 'AuthentixAI: Deepfake Analyzer',
    status: 'in-progress',
    tagline: 'Web platform to detect deepfakes in images, video and audio. In progress.',
    period: 'Oct 2026 - Present (Final Year Project, Team of 3)',
    type: 'Final-year project',
    stack: ['Next.js', 'FastAPI', 'MongoDB', 'PyTorch', 'Hugging Face'],
    highlights: [
      'Status: in progress — stack and AI pipeline are planned',
      'Planned: Vision Transformer / CLIP for image and video; Wav2Vec2 / HuBERT for Urdu audio; Grad-CAM explainability',
    ],
    links: {},
  },
]
