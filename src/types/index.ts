export interface Link {
  label: string
  href: string
}
export interface Project {
  slug: string
  title: string
  tagline: string
  status: 'completed' | 'in-progress'
  period: string
  type: string
  stack: string[]
  highlights: string[]
  links: { github?: string; live?: string }
  cover?: string // TODO: add real screenshot path
}
export interface Role {
  company: string
  title: string
  period: string
  type: string
  bullets: string[]
  stack: string[]
  link?: string
}
export interface SkillGroup {
  group: string
  items: string[]
}
