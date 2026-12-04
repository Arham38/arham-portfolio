import { motion, useReducedMotion } from 'framer-motion'
import { ProjectCard } from '@/components/project'
import { Container, SectionHeading } from '@/components/ui'
import { projects } from '@/data/projects'

export function Projects() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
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
            id="projects-heading"
            eyebrow="Projects"
            title="Selected work"
            description="Client, personal, academic, and final-year full-stack projects."
          />

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
