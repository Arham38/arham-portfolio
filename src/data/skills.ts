import type { SkillGroup } from '../types'
export const skills: SkillGroup[] = [
  {
    group: 'Languages',
    items: ['JavaScript (ES6+)', 'TypeScript', 'Python', 'Java', 'SQL', 'HTML5', 'CSS3'],
  },
  {
    group: 'Frontend',
    items: [
      'React.js',
      'Vite',
      'Redux Toolkit',
      'React Router',
      'Tailwind CSS',
      'Axios',
      'React Hook Form',
      'Formik',
      'Yup',
      'Zod',
      'Responsive Design',
      'SPA',
    ],
  },
  {
    group: 'Backend & APIs',
    items: [
      'Node.js',
      'Express.js',
      'RESTful APIs',
      'MVC',
      'Middleware',
      'CORS',
      'Rate Limiting',
      'Webhooks',
      'Payment Integration',
    ],
  },
  {
    group: 'Databases',
    items: ['MongoDB', 'Mongoose', 'PostgreSQL', 'Supabase', 'Row-Level Security', 'MySQL'],
  },
  { group: 'Security', items: ['JWT', 'RBAC', 'bcrypt', 'Helmet', 'Supabase Auth'] },
  {
    group: 'Testing',
    items: [
      'Jest',
      'Supertest',
      'Vitest',
      'Playwright (E2E)',
      'Postman',
      'Unit & Integration Testing',
    ],
  },
  { group: 'Tools & Practices', items: ['Git', 'GitHub', 'Agile/Scrum', 'SDLC', 'DSA', 'OOP'] },
]
