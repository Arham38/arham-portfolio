import { motion, useReducedMotion } from 'framer-motion'
import { FlaskConical, Layers, ShieldCheck, type LucideIcon } from 'lucide-react'
import { Card, Container, SectionHeading, Tag } from '@/components/ui'
import { skills } from '@/data/skills'
import { cn } from '@/lib/cn'

interface FocusItem {
  title: string
  detail: string
  icon: LucideIcon
}

const FOCUS_ITEMS: readonly FocusItem[] = [
  {
    title: 'Secure by default',
    detail: 'JWT, RBAC, RLS, Helmet, rate limiting',
    icon: ShieldCheck,
  },
  {
    title: 'Tested',
    detail: 'Jest, Vitest, Supertest, Playwright',
    icon: FlaskConical,
  },
  {
    title: 'Full-stack delivery',
    detail: 'React → Node/Express → MongoDB/PostgreSQL',
    icon: Layers,
  },
]

export function Skills() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-t border-border py-16 md:py-24"
    >
      <Container>
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
        >
          <SectionHeading
            id="skills-heading"
            eyebrow="Skills"
            title="Technical stack"
            description="Languages, frameworks, databases, security primitives, and testing tools used across full-stack projects."
          />

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((group, index) => {
              const isTrailingFullRow = skills.length % 3 === 1 && index === skills.length - 1

              return (
                <Card
                  key={group.group}
                  className={cn(isTrailingFullRow && 'sm:col-span-2 lg:col-span-3')}
                >
                  <h3 className="text-base font-semibold tracking-[-0.01em] text-text">
                    {group.group}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <Tag key={item}>{item}</Tag>
                    ))}
                  </div>
                </Card>
              )
            })}
          </div>

          <div className="mt-8">
            <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-muted">
              What I focus on
            </h3>
            <div className="mt-3 grid gap-4 md:grid-cols-3">
              {FOCUS_ITEMS.map(({ title, detail, icon: Icon }) => (
                <Card key={title} className="flex items-start gap-3.5 p-5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-bg text-accent">
                    <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-text">{title}</p>
                    <p className="mt-1 font-mono text-xs leading-5 text-muted">{detail}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
