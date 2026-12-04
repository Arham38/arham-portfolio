import { ArrowLeft } from 'lucide-react'
import { useParams } from 'react-router-dom'
import { Badge, Button, Container, Tag } from '@/components/ui'
import { projects } from '@/data/projects'
import { NotFound } from '@/pages/NotFound'

export function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>()
  const project = projects.find((item) => item.slug === slug)

  if (!project) {
    return <NotFound />
  }

  return (
    <section className="py-16 md:py-24">
      <Container>
        <Button as="link" to="/#projects" variant="ghost" size="sm" className="-ml-3">
          <ArrowLeft size={16} strokeWidth={1.75} aria-hidden="true" />
          <span>Back to projects</span>
        </Button>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <span className="font-mono text-xs text-muted">
            {project.type} · {project.period}
          </span>
          {project.status === 'in-progress' && (
            <Badge variant="status" dot>
              In progress
            </Badge>
          )}
        </div>

        <h1 className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-text sm:text-4xl">
          {project.title}
        </h1>
        <p className="mt-3 max-w-prose text-base leading-7 text-muted">{project.tagline}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <Tag key={tech}>{tech}</Tag>
          ))}
        </div>
      </Container>
    </section>
  )
}
