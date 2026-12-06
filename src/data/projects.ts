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
    title: 'JAB LEATHER: Fullstack E-Commerce',
    status: 'in-progress',
    tagline:
      'Full-stack leather e-commerce platform & 20-screen Shopify-style admin suite for a Sialkot atelier. Features 14-category taxonomy, USD/PKR currency engine, Supabase Auth + PostgreSQL RLS, atomic create_order RPC, and HMAC-SHA256 webhooks.',
    period: 'Apr 2025 - Present',
    type: 'Client project',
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
    highlights: [
      '14-category storefront & dynamic mega menu: product detail zoom carousels, size & hex color variant swatches, wishlist, cart, and unified USD/PKR currency conversion',
      '20-screen Shopify-style admin suite (/admin): executive revenue & stock KPIs, batch catalog actions, 8-section product editor with live Google SERP preview, and dynamic taxonomy ordering',
      'Zero-trust Supabase Auth & PostgreSQL 15 RLS: strict app_metadata.role === admin RBAC guards and database-enforced customer isolation across orders, profiles, and addresses',
      'Atomic PL/pgSQL create_order RPC with SELECT ... FOR UPDATE row locks preventing overselling, route-level code splitting (940 kB to 443 kB initial bundle), and <50ms cached catalog fallback',
      'Provider-agnostic Express 5 payments (Manual Wire/COD, Sandbox, Stripe/PayPal ready) with raw-body HMAC-SHA256 webhooks, processed_webhook_events idempotency, and 24h stale-order cleanup',
      'Automated QA across Vitest, Node backend tests, Oxlint, and Playwright E2E covering financial math, coupon validation, RLS boundaries, and webhook replay protection',
    ],
    links: { github: 'https://github.com/Arham38/JABLEATHER' },
    cover:
      'https://raw.githubusercontent.com/Arham38/JABLEATHER/main/docs/screenshots/01-storefront-home.png',
    coverAlt: 'JAB LEATHER storefront homepage with editorial hero, heritage badges, and USD/PKR switcher',
    gallery: [
      {
        src: 'https://raw.githubusercontent.com/Arham38/JABLEATHER/main/docs/screenshots/01-storefront-home.png',
        alt: 'JAB LEATHER editorial luxury hero with artisan heritage badges and currency switcher',
      },
      {
        src: 'https://raw.githubusercontent.com/Arham38/JABLEATHER/main/docs/screenshots/02-mega-menu.png',
        alt: 'JAB LEATHER 14-category dynamic mega menu across outerwear, riding, and bespoke departments',
      },
      {
        src: 'https://raw.githubusercontent.com/Arham38/JABLEATHER/main/docs/screenshots/03-shop-catalog.png',
        alt: 'JAB LEATHER catalog browse with search, department filters, and sorting',
      },
      {
        src: 'https://raw.githubusercontent.com/Arham38/JABLEATHER/main/docs/screenshots/04-product-detail.png',
        alt: 'JAB LEATHER product detail page with multi-angle gallery, size selection, and hex color swatches',
      },
      {
        src: 'https://raw.githubusercontent.com/Arham38/JABLEATHER/main/docs/screenshots/05-admin-dashboard.png',
        alt: 'JAB LEATHER executive operations dashboard tracking gross revenue, orders, and stock alerts',
      },
      {
        src: 'https://raw.githubusercontent.com/Arham38/JABLEATHER/main/docs/screenshots/06-admin-products.png',
        alt: 'JAB LEATHER admin product catalog table with status tabs and multi-select batch controls',
      },
      {
        src: 'https://raw.githubusercontent.com/Arham38/JABLEATHER/main/docs/screenshots/07-admin-product-editor.png',
        alt: 'JAB LEATHER 8-section modular product editor for media, pricing, and inventory',
      },
      {
        src: 'https://raw.githubusercontent.com/Arham38/JABLEATHER/main/docs/screenshots/07b-admin-variants-seo.png',
        alt: 'JAB LEATHER variant matrix builder and live Google SERP snippet preview',
      },
      {
        src: 'https://raw.githubusercontent.com/Arham38/JABLEATHER/main/docs/screenshots/08-admin-categories.png',
        alt: 'JAB LEATHER dynamic category reordering, department grouping, and mega menu controls',
      },
      {
        src: 'https://raw.githubusercontent.com/Arham38/JABLEATHER/main/docs/screenshots/09-mobile-storefront.png',
        alt: 'JAB LEATHER mobile-first responsive storefront with sticky bottom tab bar',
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
  {
    slug: 'sliceflow-ai',
    title: 'SliceFlow AI: Pizza Voice Agent & KDS',
    status: 'in-progress',
    tagline:
      'Multi-tenant restaurant voice ordering and kitchen operations platform pairing an autonomous Vapi.ai phone agent with a real-time Socket.IO Kitchen Display System (KDS), call audit transcripts, integer VAT/pricing, and EU allergen management. In progress.',
    period: '2026 - Present (Solo)',
    type: 'Personal project',
    stack: [
      'React 19',
      'Vite',
      'Node.js',
      'Express 5',
      'MongoDB',
      'Socket.IO',
      'Vapi.ai',
      'Playwright',
    ],
    highlights: [
      'Autonomous Vapi.ai voice ordering with dynamic multi-language tenant prompts, tool webhooks (getRestaurantInfo, getMenu, calculateOrder, createOrder), and idempotent call transcript/cost audit logs',
      'Real-time 4-stage Kanban Kitchen Display System (KDS) over tenant-scoped Socket.IO rooms with urgency timers, audio chime alerts, and light/dark themes',
      'European pricing & compliance: integer cents/pence storage, inclusive/exclusive VAT calculation, 14 official EU allergens, multilingual menu translations, and reusable modifier groups',
      'Multi-tenant JWT + RBAC isolation (superadmin, admin, staff), E.164 phone validation (libphonenumber-js), and IANA timezone opening-hour evaluation',
      'Automated backend unit/API integration tests (node --test), Socket.IO room isolation tests, and Playwright E2E coverage',
    ],
    // TODO(owner): repo https://github.com/Arham38/pizza-voice-agent is currently private; add github link if made public
    links: {},
    cover: '/images/projects/sliceflow-ai/02-order-board-light.png',
    coverAlt: 'SliceFlow AI real-time Kitchen Display System orders board in light mode',
    gallery: [
      {
        src: '/images/projects/sliceflow-ai/02-order-board-light.png',
        alt: 'SliceFlow AI real-time Kanban Kitchen Display System orders board (light theme)',
      },
      {
        src: '/images/projects/sliceflow-ai/03-order-board-dark.png',
        alt: 'SliceFlow AI real-time Kanban Kitchen Display System orders board (dark theme)',
      },
      {
        src: '/images/projects/sliceflow-ai/06-call-history.png',
        alt: 'SliceFlow AI call history view tracking incoming AI telephony sessions and linked orders',
      },
      {
        src: '/images/projects/sliceflow-ai/07-transcript-drawer.png',
        alt: 'SliceFlow AI call transcript and summary drawer showing AI phone ordering conversation',
      },
      {
        src: '/images/projects/sliceflow-ai/04-menu-management.png',
        alt: 'SliceFlow AI menu and modifier management with category filters and stock toggles',
      },
      {
        src: '/images/projects/sliceflow-ai/05-menu-modal.png',
        alt: 'SliceFlow AI menu item editor modal with EU allergen checkboxes and translations',
      },
      {
        src: '/images/projects/sliceflow-ai/01-login.png',
        alt: 'SliceFlow AI Kitchen Hub authentication screen',
      },
    ],
  },
  {
    slug: 'proshop-mern',
    title: 'ProShop eCommerce Platform',
    status: 'completed',
    tagline:
      'Full-featured MERN eCommerce platform with shopping cart, product reviews, top-products carousel, search/pagination, JWT auth, admin catalog/order dashboard, and multi-step checkout (COD, JazzCash, EasyPaisa, Raast, Card).',
    period: 'Oct 2026',
    type: 'Personal project',
    stack: [
      'React',
      'Redux',
      'React Bootstrap',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'JWT',
    ],
    highlights: [
      'Shopping cart with persistent storage, product star ratings & reviews, top-products carousel, and keyword search with pagination',
      'Multi-step checkout workflow supporting Cash on Delivery (COD), JazzCash, EasyPaisa, Bank Transfer / Raast, and Card payment',
      'JWT authentication with bcrypt password hashing, user profile updates, and past order history',
      'Admin dashboard to create/update/delete catalog products, manage user privileges, and mark customer orders as delivered',
      'Multer image uploads and database seeder scripts for sample products and user accounts',
    ],
    // TODO(owner): repo homepage https://proshop-mern-rho.vercel.app currently returns 404; add live URL once redeployed
    links: { github: 'https://github.com/Arham38/proshop_Mern' },
    cover:
      'https://raw.githubusercontent.com/Arham38/proshop_Mern/main/uploads/Screen%20Shot%202020-09-29%20at%205.50.52%20PM.png',
    coverAlt: 'ProShop eCommerce Platform storefront homepage and product catalog',
    gallery: [
      {
        src: 'https://raw.githubusercontent.com/Arham38/proshop_Mern/main/uploads/Screen%20Shot%202020-09-29%20at%205.50.52%20PM.png',
        alt: 'ProShop eCommerce Platform storefront homepage and product catalog',
      },
    ],
  },
  {
    slug: 'flight-booking-app',
    title: 'Flight Ticket Booking App',
    status: 'completed',
    tagline:
      'Responsive flight-booking client built with React and Vite where travelers search routes and dates, compare flights, book seats, and manage bookings alongside admin flight and user management workflows.',
    period: 'Oct 2026',
    type: 'Personal project',
    stack: [
      'React 18',
      'Vite',
      'React Router',
      'Axios',
      'Formik',
      'Yup',
      'Material UI',
      'Google Maps',
    ],
    highlights: [
      'Flight search by route and travel dates, flight browsing, seat booking, and booking management',
      'Account registration, sign-in, profile management, and forgot/reset password flows with Formik & Yup validation',
      'Admin workflows to create and edit flights and manage user records',
      'Interactive map integration (@react-google-maps/api and Leaflet) plus responsive destination cards',
      'Lazy-loaded React Router routes and optimized WebP/video assets',
    ],
    links: {
      github: 'https://github.com/Arham38/Flight-Ticket-Booking-App',
      live: 'https://flight-ticket-booking-arham.vercel.app/home',
    },
    cover: '/images/projects/flight-booking/cover.jpg',
    coverAlt: 'Flight Ticket Booking App minimalist route search and seat selection preview',
    gallery: [
      {
        src: '/images/projects/flight-booking/cover.jpg',
        alt: 'Flight Ticket Booking App minimalist route search and seat selection preview',
      },
    ],
  },
  {
    slug: 'shophub-ecommerce',
    title: 'ShopHub: MERN E-Commerce Store',
    status: 'completed',
    tagline:
      'Full-stack MERN storefront with product browsing, category/brand/price filtering, favorites, shopping cart, checkout, and an admin dashboard for managing products, categories, users, and orders.',
    period: 'Oct 2026',
    type: 'Personal project',
    stack: [
      'React',
      'Vite',
      'Redux Toolkit',
      'Tailwind CSS',
      'Flowbite',
      'Node.js',
      'Express.js',
      'MongoDB',
    ],
    highlights: [
      'Product catalog browsing, keyword search, and filtering by category, brand, and price',
      'Favorites list, shopping cart, checkout flow, order history, and PayPal configuration support',
      'JWT authentication with bcrypt password hashing and HTTP-only cookies',
      'Admin dashboard for managing products, categories, customers, orders, and image uploads',
    ],
    links: {
      github: 'https://github.com/Arham38/MERN-ECommernce-Store',
      live: 'https://shophub-arham.vercel.app/',
    },
    cover:
      'https://raw.githubusercontent.com/Arham38/MERN-ECommernce-Store/main/docs/screenshots/home.png',
    coverAlt: 'ShopHub MERN E-Commerce Store home page',
    gallery: [
      {
        src: 'https://raw.githubusercontent.com/Arham38/MERN-ECommernce-Store/main/docs/screenshots/home.png',
        alt: 'ShopHub home page and featured products',
      },
      {
        src: 'https://raw.githubusercontent.com/Arham38/MERN-ECommernce-Store/main/docs/screenshots/shop.png',
        alt: 'ShopHub shop page with category, brand, and price filters',
      },
      {
        src: 'https://raw.githubusercontent.com/Arham38/MERN-ECommernce-Store/main/docs/screenshots/product-details.png',
        alt: 'ShopHub product details page',
      },
    ],
  },
]
