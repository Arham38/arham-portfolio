import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Github, Globe } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '@/components/ui'
import { cn } from '@/lib/cn'
import type { Project } from '@/types'

export interface ProjectCardProps {
  project: Project
}

function getProjectInitials(title: string): string {
  const baseTitle = (title.split(':')[0] ?? title).trim()
  const words = baseTitle.split(/\s+/).filter(Boolean)

  if (words.length >= 2) {
    return `${words[0]?.[0] ?? ''}${words[1]?.[0] ?? ''}`.toUpperCase()
  }

  const single = words[0] ?? ''
  const capitals = single.match(/[A-Z]/g)
  if (capitals && capitals.length >= 2) {
    return `${capitals[0]}${capitals[1]}`
  }

  return single.slice(0, 2).toUpperCase()
}

export function ProjectCard({ project }: ProjectCardProps) {
  const initials = getProjectInitials(project.title)
  const cardRef = useRef<HTMLElement | null>(null)
  const imgRef = useRef<HTMLImageElement | null>(null)
  const [loaded, setLoaded] = useState(false)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    setHasError(false)
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true)
    } else {
      setLoaded(false)
    }
  }, [project.cover])

  const showImage = Boolean(project.cover) && !hasError

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    card.style.setProperty('--spot-x', `${event.clientX - rect.left}px`)
    card.style.setProperty('--spot-y', `${event.clientY - rect.top}px`)
  }

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-bg shadow-sm transition-[transform,border-color,box-shadow] duration-200 ease-out hover:-translate-y-1 hover:border-muted/40 hover:shadow-md motion-reduce:hover:translate-y-0 dark:bg-surface"
    >
      <div
        aria-hidden="true"
        className="card-spotlight pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:hidden"
      />
      <div className="relative aspect-video w-full overflow-hidden rounded-t-2xl border-b border-border bg-surface">
        {showImage ? (
          <>
            {!loaded && (
              <div
                aria-hidden="true"
                className="absolute inset-0 animate-pulse bg-zinc-200/70 motion-reduce:animate-none dark:bg-zinc-800/70"
              />
            )}
            <img
              ref={imgRef}
              src={project.cover}
              alt={project.coverAlt ?? `${project.title} preview`}
              width={800}
              height={450}
              loading="lazy"
              decoding="async"
              onLoad={() => setLoaded(true)}
              onError={() => {
                setHasError(true)
                setLoaded(true)
              }}
              className={cn(
                'h-full w-full object-cover object-top transition-[transform,opacity] duration-300 ease-out group-hover:scale-[1.03] motion-reduce:group-hover:scale-100',
                loaded ? 'opacity-100' : 'opacity-0',
              )}
            />
          </>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 bg-gradient-to-br from-zinc-100 via-zinc-50 to-zinc-200/70 px-6 text-center dark:from-zinc-900 dark:via-zinc-900 dark:to-zinc-800/80">
            <span className="text-2xl font-bold tracking-tighter text-text/80">{initials}</span>
            <span className="font-mono text-[11px] text-muted">{project.type}</span>
          </div>
        )}

        {(project.links.live || project.links.github) && (
          <div className="absolute right-3 top-3 z-10 flex items-center gap-1.5">
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} website`}
                className="inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-1 text-[11px] font-medium text-accent-fg shadow-sm transition-colors hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
              >
                <Globe size={11} strokeWidth={2} aria-hidden="true" />
                <span>Website</span>
              </a>
            )}
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} source code on GitHub`}
                className="inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-1 text-[11px] font-medium text-accent-fg shadow-sm transition-colors hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
              >
                <Github size={11} strokeWidth={2} aria-hidden="true" />
                <span>Source</span>
              </a>
            )}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between gap-4 p-5">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-base font-bold tracking-tight text-text">
              <Link
                to={`/projects/${project.slug}`}
                className="rounded after:absolute after:inset-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
              >
                {project.title}
              </Link>
            </h3>
            <ArrowUpRight
              size={16}
              strokeWidth={1.75}
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-muted transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-text motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
            />
          </div>

          <div className="mt-1 flex flex-wrap items-center gap-2">
            <p className="text-xs text-muted">{project.period}</p>
            {project.status === 'in-progress' && (
              <Badge variant="status" dot>
                In progress
              </Badge>
            )}
          </div>

          <p className="mt-2.5 text-xs leading-relaxed text-muted sm:text-sm">{project.tagline}</p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="inline-flex items-center rounded-md border border-border bg-surface px-2 py-0.5 text-[11px] font-medium text-muted dark:bg-bg"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </article>
  )
}
