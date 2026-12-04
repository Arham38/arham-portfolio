import { ExternalLink, Github } from 'lucide-react'
import { Badge, BlurFade, Button, Card, Container, Tag } from '@/components/ui'
import { experience } from '@/data/experience'

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="py-8 sm:py-10">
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
            <BlurFade key={`${role.company}-${role.period}`} delay={0.08 + index * 0.05}>
              <Card className="p-5 sm:p-6">
                <div className="flex flex-col gap-3 border-b border-border pb-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-semibold tracking-tight text-text">
                        {role.title}
                      </h3>
                      <Badge variant="default">{role.type}</Badge>
                    </div>
                    <p className="mt-0.5 text-sm text-muted">{role.company}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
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
                        <Github size={14} strokeWidth={1.75} aria-hidden="true" />
                        <span>Repo</span>
                        <ExternalLink size={12} strokeWidth={1.75} aria-hidden="true" />
                      </Button>
                    )}
                  </div>
                </div>

                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
                  {role.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-muted"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-border pt-3">
                  {role.stack.map((tech) => (
                    <Tag key={tech}>{tech}</Tag>
                  ))}
                </div>
              </Card>
            </BlurFade>
          ))}
        </div>
      </Container>
    </section>
  )
}
