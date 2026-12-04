import { ArrowRight } from 'lucide-react'
import { Badge, Button, Card, Container, SectionHeading, Tag } from '@/components/ui'
import { experience } from '@/data/experience'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'
import { skills } from '@/data/skills'

export function Home() {
  return (
    <>
      <section className="py-16 md:py-24">
        <Container>
          <Badge dot>{profile.availability}</Badge>
          <h1 className="mt-5 text-4xl font-semibold tracking-[-0.02em] text-text sm:text-[56px] sm:leading-[60px]">
            {profile.name}
          </h1>
          <p className="mt-4 max-w-prose text-base leading-7 text-muted">{profile.summary}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button as="a" href="#projects" variant="primary">
              <span>Projects</span>
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </Button>
            <Button as="a" href={profile.resumeUrl} download variant="secondary">
              Resume
            </Button>
          </div>
        </Container>
      </section>

      <section
        id="about"
        aria-labelledby="about-heading"
        className="border-t border-border py-16 md:py-24"
      >
        <Container>
          <SectionHeading
            id="about-heading"
            eyebrow="About"
            title={profile.education.school}
            description={`${profile.education.degree} · ${profile.education.period}`}
          />
        </Container>
      </section>

      <section
        id="projects"
        aria-labelledby="projects-heading"
        className="border-t border-border py-16 md:py-24"
      >
        <Container>
          <SectionHeading id="projects-heading" eyebrow="Projects" title="Selected work" />
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <Card key={project.slug} interactive className="flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-muted">{project.type}</span>
                    {project.status === 'in-progress' && (
                      <Badge variant="status" dot>
                        In progress
                      </Badge>
                    )}
                  </div>
                  <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-text">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{project.tagline}</p>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 3).map((item) => (
                      <Tag key={item}>{item}</Tag>
                    ))}
                  </div>
                  <Button as="link" to={`/projects/${project.slug}`} variant="ghost" size="sm">
                    View
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section
        id="experience"
        aria-labelledby="experience-heading"
        className="border-t border-border py-16 md:py-24"
      >
        <Container>
          <SectionHeading
            id="experience-heading"
            eyebrow="Experience"
            title={experience[0]?.title ?? 'Experience'}
            description={
              experience[0] ? `${experience[0].company} · ${experience[0].period}` : undefined
            }
          />
        </Container>
      </section>

      <section
        id="skills"
        aria-labelledby="skills-heading"
        className="border-t border-border py-16 md:py-24"
      >
        <Container>
          <SectionHeading id="skills-heading" eyebrow="Skills" title="Technical stack" />
          <div className="mt-6 flex flex-wrap gap-2">
            {skills
              .slice(0, 3)
              .flatMap((group) =>
                group.items
                  .slice(0, 3)
                  .map((item) => <Tag key={`${group.group}-${item}`}>{item}</Tag>),
              )}
          </div>
        </Container>
      </section>

      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="border-t border-border py-16 md:py-24"
      >
        <Container>
          <SectionHeading
            id="contact-heading"
            eyebrow="Contact"
            title={profile.email}
            description={profile.availability}
          />
        </Container>
      </section>
    </>
  )
}
