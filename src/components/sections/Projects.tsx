import { ProjectCard } from '@/components/project'
import { BlurFade, Container } from '@/components/ui'
import { projects } from '@/data/projects'

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="py-8 sm:py-10">
      <Container className="space-y-4">
        <BlurFade delay={0.04}>
          <h2
            id="projects-heading"
            className="text-xl font-bold tracking-tight text-text sm:text-2xl"
          >
            Projects
          </h2>
        </BlurFade>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {projects.map((project, index) => (
            <BlurFade key={project.slug} delay={0.06 + index * 0.05}>
              <ProjectCard project={project} />
            </BlurFade>
          ))}
        </div>
      </Container>
    </section>
  )
}
