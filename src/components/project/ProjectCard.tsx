import { ArrowRight, ExternalLink, Github } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge, Button, Card, Tag } from '@/components/ui'
import type { Project } from '@/types'

export interface ProjectCardProps {
  project: Project
}

function getProjectInitials(title: string): string {
  const baseTitle = (title.split('—')[0] ?? title).trim()
  const words = baseTitle.split(/\s+/).filter(Boolean)

  if (words.length >= 2) {
    const first = words[0]?.[0] ?? ''
    const second = words[1]?.[0] ?? ''
    return `${first}${second}`.toUpperCase()
  }

  const single = words[0] ?? ''
  const capitals = single.match(/[A-Z]/g)
  if (capitals && capitals.length >= 2) {
    return `${capitals[0]}${capitals[1]}`
  }

  return single.slice(0, 2).toUpperCase()
}

export function ProjectCard({ project }: ProjectCardProps) {
  const visibleStack = project.stack.slice(0, 4)
  const remainingCount = Math.max(0, project.stack.length - 4)
  const initials = getProjectInitials(project.title)

  return (
    <Card interactive className="flex h-full flex-col overflow-hidden p-0">
      <Link
        to={`/projects/${project.slug}`}
        aria-label={`View case study for ${project.title}`}
        className="group block border-b border-border bg-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
      >
        <div className="relative aspect-[16/9] w-full overflow-hidden">
          {project.cover ? (
            <img
              src={project.cover}
              alt={`${project.title} screenshot`}
              width={800}
              height={450}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-200 ease-out group-hover:scale-[1.01] motion-reduce:group-hover:scale-100"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-bg px-6 text-center">
              <span className="font-mono text-2xl font-semibold tracking-tight text-text transition-colors group-hover:text-accent">
                {initials}
              </span>
              <span className="font-mono text-xs text-muted">{project.type}</span>
            </div>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col justify-between gap-5 p-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs text-muted">
              {project.type} · {project.period}
            </span>
            {project.status === 'in-progress' && (
              <Badge variant="status" dot>
                In progress
              </Badge>
            )}
          </div>

          <h3 className="mt-2.5 text-xl font-semibold tracking-[-0.02em] text-text">
            <Link
              to={`/projects/${project.slug}`}
              className="rounded transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            >
              {project.title}
            </Link>
          </h3>

          <p className="mt-2 text-sm leading-6 text-muted">{project.tagline}</p>
        </div>

        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {visibleStack.map((tech) => (
              <Tag key={tech}>{tech}</Tag>
            ))}
            {remainingCount > 0 && <Tag>+{remainingCount}</Tag>}
          </div>

          <div className="flex flex-wrap items-center gap-2 border-t border-border pt-4">
            <Button as="link" to={`/projects/${project.slug}`} variant="secondary" size="sm">
              <span>Case study</span>
              <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
            </Button>

            {project.links.github && (
              <Button
                as="a"
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                variant="ghost"
                size="sm"
              >
                <Github size={15} strokeWidth={1.75} aria-hidden="true" />
                <span>GitHub</span>
              </Button>
            )}

            {project.links.live && (
              <Button
                as="a"
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                variant="ghost"
                size="sm"
              >
                <ExternalLink size={15} strokeWidth={1.75} aria-hidden="true" />
                <span>Live</span>
              </Button>
            )}
          </div>
        </div>
      </div>
    </Card>
  )
}
