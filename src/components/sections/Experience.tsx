import { motion, useReducedMotion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'
import { Badge, Button, Card, Container, SectionHeading, Tag } from '@/components/ui'
import { experience } from '@/data/experience'

export function Experience() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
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
            id="experience-heading"
            eyebrow="Experience"
            title="Work history"
            description="Client engineering experience delivering production-ready full-stack web software."
          />

          <div className="relative mt-8 space-y-8 pl-6 before:absolute before:bottom-2 before:left-[5px] before:top-2 before:w-px before:bg-border sm:pl-8">
            {experience.map((role) => (
              <div key={`${role.company}-${role.period}`} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-6 top-7 h-2.5 w-2.5 rounded-full border-2 border-accent bg-bg sm:-left-8"
                />

                <Card>
                  <div className="flex flex-col gap-4 border-b border-border pb-5 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-xl font-semibold tracking-[-0.02em] text-text">
                          {role.title}
                        </h3>
                        <Badge variant="accent">{role.type}</Badge>
                      </div>
                      <p className="mt-1 text-sm font-medium text-muted">{role.company}</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono text-xs text-muted">{role.period}</span>
                      {role.link && (
                        <Button
                          as="a"
                          href={role.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          variant="secondary"
                          size="sm"
                        >
                          <Github size={15} strokeWidth={1.75} aria-hidden="true" />
                          <span>Repository</span>
                          <ExternalLink size={14} strokeWidth={1.75} aria-hidden="true" />
                        </Button>
                      )}
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2.5 text-sm leading-6 text-muted sm:text-base sm:leading-7">
                    {role.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-border pt-4">
                    {role.stack.map((tech) => (
                      <Tag key={tech}>{tech}</Tag>
                    ))}
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
