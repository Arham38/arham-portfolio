import type { Project } from '../types'

// All project preview and gallery image URLs live here.
// TODO(owner): add live deployment URLs where available and replace SME ERP / AuthentixAI
// Unsplash placeholder images with real project screenshots when ready.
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
    cover:
      'https://raw.githubusercontent.com/Arham38/LMS/main/docs/screenshots/01_hero_landing.png',
    coverAlt:
      'CodeCraft Academy landing page showcasing active bootcamp cohort and tuition details',
    gallery: [
      {
        src: 'https://raw.githubusercontent.com/Arham38/LMS/main/docs/screenshots/01_hero_landing.png',
        alt: 'CodeCraft Academy landing page and active cohort hero',
      },
      {
        src: 'https://raw.githubusercontent.com/Arham38/LMS/main/docs/screenshots/02_course_catalog.png',
        alt: 'CodeCraft Academy multi-track course catalog with batch numbers and PKR tuition',
      },
      {
        src: 'https://raw.githubusercontent.com/Arham38/LMS/main/docs/screenshots/03_course_detail.png',
        alt: 'CodeCraft Academy course detail syllabus broken down by weeks and outcomes',
      },
      {
        src: 'https://raw.githubusercontent.com/Arham38/LMS/main/docs/screenshots/04_admin_dashboard.png',
        alt: 'CodeCraft Academy executive admin dashboard tracking students, enrollments, and PKR revenue',
      },
      {
        src: 'https://raw.githubusercontent.com/Arham38/LMS/main/docs/screenshots/05_admin_courses.png',
        alt: 'CodeCraft Academy admin course and cohort manager',
      },
      {
        src: 'https://raw.githubusercontent.com/Arham38/LMS/main/docs/screenshots/06_admin_ledger.png',
        alt: 'CodeCraft Academy PKR payment verification ledger',
      },
      {
        src: 'https://raw.githubusercontent.com/Arham38/LMS/main/docs/screenshots/07_admin_sessions.png',
        alt: 'CodeCraft Academy live lecture scheduling and join window access control',
      },
      {
        src: 'https://raw.githubusercontent.com/Arham38/LMS/main/docs/screenshots/08_student_dashboard.png',
        alt: 'CodeCraft Academy student portal workspace',
      },
      {
        src: 'https://raw.githubusercontent.com/Arham38/LMS/main/docs/screenshots/09_student_grades.png',
        alt: 'CodeCraft Academy student gradebook and performance metrics',
      },
      {
        src: 'https://raw.githubusercontent.com/Arham38/LMS/main/docs/screenshots/10_design_system_styleguide.png',
        alt: 'CodeCraft Academy custom design system styleguide',
      },
    ],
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
    cover:
      'https://raw.githubusercontent.com/Arham38/JABLEATHER/main/docs/screenshots/01-storefront-home.png',
    coverAlt: 'JAB LEATHER storefront homepage with editorial hero and currency switcher',
    gallery: [
      {
        src: 'https://raw.githubusercontent.com/Arham38/JABLEATHER/main/docs/screenshots/01-storefront-home.png',
        alt: 'JAB LEATHER storefront homepage hero and atelier identity',
      },
      {
        src: 'https://raw.githubusercontent.com/Arham38/JABLEATHER/main/docs/screenshots/02-mega-menu.png',
        alt: 'JAB LEATHER 14-category dynamic mega menu navigation',
      },
      {
        src: 'https://raw.githubusercontent.com/Arham38/JABLEATHER/main/docs/screenshots/03-shop-catalog.png',
        alt: 'JAB LEATHER catalog browse with instant filtering and sorting',
      },
      {
        src: 'https://raw.githubusercontent.com/Arham38/JABLEATHER/main/docs/screenshots/04-product-detail.png',
        alt: 'JAB LEATHER product detail page with gallery, size selection, and color swatches',
      },
      {
        src: 'https://raw.githubusercontent.com/Arham38/JABLEATHER/main/docs/screenshots/05-admin-dashboard.png',
        alt: 'JAB LEATHER executive operations admin dashboard',
      },
      {
        src: 'https://raw.githubusercontent.com/Arham38/JABLEATHER/main/docs/screenshots/06-admin-products.png',
        alt: 'JAB LEATHER admin product catalog management table',
      },
      {
        src: 'https://raw.githubusercontent.com/Arham38/JABLEATHER/main/docs/screenshots/07-admin-product-editor.png',
        alt: 'JAB LEATHER 8-section product editor overview',
      },
      {
        src: 'https://raw.githubusercontent.com/Arham38/JABLEATHER/main/docs/screenshots/07b-admin-variants-seo.png',
        alt: 'JAB LEATHER variant matrix and Google SERP snippet preview',
      },
      {
        src: 'https://raw.githubusercontent.com/Arham38/JABLEATHER/main/docs/screenshots/08-admin-categories.png',
        alt: 'JAB LEATHER dynamic category and taxonomy management',
      },
      {
        src: 'https://raw.githubusercontent.com/Arham38/JABLEATHER/main/docs/screenshots/09-mobile-storefront.png',
        alt: 'JAB LEATHER responsive mobile shopper storefront',
      },
    ],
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
    // TODO(owner): replace placeholder Unsplash URL with real SME ERP screenshot
    cover: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80',
    coverAlt: 'SME ERP System analytics dashboard placeholder preview',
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
    // TODO(owner): replace placeholder Unsplash URL with real AuthentixAI screenshot when available
    cover: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&q=80',
    coverAlt: 'AuthentixAI Deepfake Analyzer AI concept placeholder preview',
  },
]
