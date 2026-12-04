import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Briefcase, ChevronRight, ExternalLink, Github } from 'lucide-react'
import { BlurFade, Container } from '@/components/ui'
import { experience } from '@/data/experience'
import { cn } from '@/lib/cn'
import type { Role } from '@/types'

function ExperienceItem({ role, delay }: { role: Role; delay: number }) {
  const [isExpanded, setIsExpanded] = useState(false)
  const prefersReducedMotion = useReducedMotion()
  const panelId = `exp-panel-${role.company.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`

  return (
    <BlurFade delay={delay}>
      <div className="group">
        <button
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          aria-expanded={isExpanded}
          aria-controls={panelId}
          className="flex w-full items-start gap-3.5 rounded-lg py-1 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg sm:gap-4"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-text ring-1 ring-border/60 ring-offset-2 ring-offset-bg sm:h-12 sm:w-12">
            <Briefcase size={20} strokeWidth={1.75} aria-hidden="true" />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
              <div className="min-w-0">
                <div className="inline-flex items-center gap-1">
                  <h3 className="text-sm font-semibold tracking-tight text-text sm:text-base">
                    {role.company}
                  </h3>
                  <ChevronRight
                    size={15}
                    strokeWidth={2}
                    aria-hidden="true"
                    className={cn(
                      'shrink-0 text-muted transition-transform duration-200 ease-out group-hover:text-text',
                      isExpanded ? 'rotate-90 text-text' : 'rotate-0',
                    )}
                  />
                </div>
                <p className="mt-0.5 text-xs text-muted sm:text-sm">{role.title}</p>
              </div>

              <span className="shrink-0 text-xs tabular-nums text-muted sm:text-right sm:text-sm">
                {role.period}
              </span>
            </div>
          </div>
        </button>

        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              id={panelId}
              initial={
                prefersReducedMotion ? { opacity: 1, height: 'auto' } : { opacity: 0, height: 0 }
              }
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden pl-[58px] sm:pl-[64px]"
            >
              <div className="pb-2 pt-2.5">
                <ul className="space-y-1.5 text-xs leading-relaxed text-muted sm:text-sm">
                  {role.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                  <li className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted"
                    />
                    <span>
                      <span className="font-medium text-text">Stack:</span> {role.stack.join(', ')}.
                    </span>
                  </li>
                </ul>

                {role.link && (
                  <a
                    href={role.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 rounded text-xs font-medium text-text underline decoration-muted/50 underline-offset-4 hover:decoration-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                  >
                    <Github size={13} strokeWidth={1.75} aria-hidden="true" />
                    <span>{role.link.replace('https://', '')}</span>
                    <ExternalLink size={11} strokeWidth={1.75} aria-hidden="true" />
                  </a>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </BlurFade>
  )
}

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="py-6 sm:py-8">
      <Container className="space-y-4">
        <BlurFade delay={0.04}>
          <h2
            id="experience-heading"
            className="text-xl font-bold tracking-tight text-text sm:text-2xl"
          >
            Work Experience
          </h2>
        </BlurFade>

        <div className="space-y-4">
          {experience.map((role, index) => (
            <ExperienceItem
              key={`${role.company}-${role.period}`}
              role={role}
              delay={0.08 + index * 0.05}
            />
          ))}
        </div>
      </Container>
    </section>
  )
}
