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
      'Next.js',
      'Vite',
      'Redux Toolkit',
      'React Router',
      'Tailwind CSS',
      'Axios',
      'React Hook Form',
      'Formik',
      'Yup',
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
    group: 'Machine Learning & Data',
    items: ['Machine Learning', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
  },
  {
    group: 'DevOps & Testing',
    items: ['DevOps', 'Docker', 'Supertest', 'Vitest', 'Postman', 'Unit & Integration Testing'],
  },
  { group: 'Tools & Practices', items: ['Git', 'GitHub', 'Agile/Scrum', 'SDLC', 'DSA', 'OOP'] },
]

export const skillPillNames = [
  'React',
  'Next.js',
  'TypeScript',
  'JavaScript',
  'Node.js',
  'Express.js',
  'MongoDB',
  'PostgreSQL',
  'Supabase',
  'Python',
  'Java',
  'Tailwind CSS',
  'Redux Toolkit',
  'Git',
  'GitHub',
  'Postman',
  'Vite',
  'DevOps',
  'Docker',
  'Machine Learning',
  'Scikit-learn',
  'Pandas',
  'NumPy',
  'Matplotlib',
  'Seaborn',
] as const

export type SkillPillName = (typeof skillPillNames)[number]
