import { ProjectCard } from '@/components/project'
import { BlurFade, Container } from '@/components/ui'
import { projects } from '@/data/projects'

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="py-8 sm:py-12">
      <Container className="space-y-8">
        <BlurFade delay={0.04} className="space-y-2.5 text-center">
          <div className="inline-flex items-center rounded-lg bg-accent px-3 py-1 text-xs font-medium text-accent-fg">
            My Projects
          </div>
          <h2
            id="projects-heading"
            className="text-3xl font-bold tracking-tighter text-text sm:text-4xl"
          >
            Check out my latest work
          </h2>
          <p className="mx-auto max-w-[540px] text-sm leading-relaxed text-muted sm:text-base">
            I&apos;ve worked on a variety of projects, from simple websites to complex web
            applications. Here are a few of my favorites.
          </p>
        </BlurFade>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {projects.map((project, index) => (
            <BlurFade key={project.slug} delay={0.06 + index * 0.05} className="h-full">
              <ProjectCard project={project} />
            </BlurFade>
          ))}
        </div>
      </Container>
    </section>
  )
}
