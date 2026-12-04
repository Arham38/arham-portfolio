import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react'
import { Badge, Button, Card, Container, Tag } from '@/components/ui'
import { profile } from '@/data/profile'

interface StackGroup {
  label: string
  items: readonly string[]
}

const CORE_STACK: readonly StackGroup[] = [
  { label: 'Frontend', items: ['React', 'TypeScript'] },
  { label: 'Backend', items: ['Node.js', 'Express'] },
  { label: 'Databases', items: ['MongoDB', 'PostgreSQL / Supabase'] },
  { label: 'Testing', items: ['Playwright'] },
]

export function Hero() {
  const prefersReducedMotion = useReducedMotion()

  const handleViewProjects = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById('projects')
    if (target) {
      event.preventDefault()
      target.scrollIntoView()
      window.history.replaceState(null, '', '/#projects')
    }
  }

  return (
    <section className="relative overflow-hidden py-10 sm:py-16 lg:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[360px] w-[720px] -translate-x-1/2 rounded-full bg-accent opacity-[0.05] blur-3xl"
      />

      <Container className="relative">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
        >
          <div className="lg:col-span-7">
            <Badge dot>{profile.availability}</Badge>

            <h1 className="mt-4 text-[36px] font-semibold leading-[1.12] tracking-[-0.02em] text-text sm:text-[56px] sm:leading-[60px]">
              {profile.name}
            </h1>

            <p className="mt-2.5 text-lg font-medium text-muted sm:text-xl">
              {profile.titles.slice(0, 2).join(' · ')}
            </p>

            <p className="mt-4 max-w-prose text-base leading-7 text-muted">{profile.summary}</p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button as="a" href="#projects" onClick={handleViewProjects} variant="primary">
                <span>View projects</span>
                <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
              </Button>

              <Button as="a" href={profile.resumeUrl} download variant="secondary">
                <Download size={16} strokeWidth={1.75} aria-hidden="true" />
                <span>Download resume</span>
              </Button>

              <div className="flex items-center gap-2">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-muted transition-colors duration-150 hover:border-accent/40 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                >
                  <Github size={18} strokeWidth={1.75} aria-hidden="true" />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-muted transition-colors duration-150 hover:border-accent/40 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                >
                  <Linkedin size={18} strokeWidth={1.75} aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  aria-label="Send email"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-muted transition-colors duration-150 hover:border-accent/40 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                >
                  <Mail size={18} strokeWidth={1.75} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <Card className="p-5 sm:p-6">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h2 className="text-sm font-semibold tracking-[-0.01em] text-text">Core stack</h2>
                <span className="font-mono text-xs text-muted">MERN · Full Stack</span>
              </div>

              <dl className="mt-4 space-y-3.5">
                {CORE_STACK.map((group) => (
                  <div
                    key={group.label}
                    className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                  >
                    <dt className="font-mono text-xs text-muted">{group.label}</dt>
                    <dd className="flex flex-wrap gap-1.5 sm:justify-end">
                      {group.items.map((item) => (
                        <Tag key={item}>{item}</Tag>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </Card>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
