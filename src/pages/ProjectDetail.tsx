import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, Github, Globe } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { Seo } from '@/components/layout'
import { Gallery, ProjectMeta, TechStack } from '@/components/project'
import { Button, Container } from '@/components/ui'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'
import { NotFound } from '@/pages/NotFound'

export function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>()
  const projectIndex = projects.findIndex((item) => item.slug === slug)
  const project = projectIndex >= 0 ? projects[projectIndex] : undefined

  if (!project) {
    return <NotFound />
  }

  const prevProject = projectIndex > 0 ? projects[projectIndex - 1] : undefined
  const nextProject =
    projectIndex >= 0 && projectIndex < projects.length - 1 ? projects[projectIndex + 1] : undefined
  const hasLinks = Boolean(project.links.github || project.links.live)

  return (
    <>
      <Seo
        title={`${project.title} — ${profile.name}`}
        description={project.tagline}
        pathname={`/projects/${project.slug}`}
        image={project.cover}
        type="article"
      />

      <article className="py-12 sm:py-16">
        <Container className="space-y-8">
          <div>
            <Button as="link" to="/#projects" variant="ghost" size="sm" className="-ml-3">
              <ArrowLeft size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>Back to projects</span>
            </Button>

            <div className="mt-5">
              <ProjectMeta period={project.period} type={project.type} status={project.status} />
            </div>

            <h1 className="mt-3 text-3xl font-bold tracking-tighter text-text sm:text-4xl">
              {project.title}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              {project.tagline}
            </p>

            {hasLinks && (
              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                {project.links.live && (
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3.5 py-1.5 text-xs font-medium text-accent-fg shadow-sm transition-colors hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                  >
                    <Globe size={13} strokeWidth={2} aria-hidden="true" />
                    <span>Website</span>
                    <ExternalLink size={12} strokeWidth={2} aria-hidden="true" />
                  </a>
                )}
                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3.5 py-1.5 text-xs font-medium text-accent-fg shadow-sm transition-colors hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                  >
                    <Github size={13} strokeWidth={2} aria-hidden="true" />
                    <span>Source on GitHub</span>
                    <ExternalLink size={12} strokeWidth={2} aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </div>

          <Gallery
            title={project.title}
            cover={project.cover}
            coverAlt={project.coverAlt}
            images={project.gallery}
          />

          <div className="space-y-8">
            <section aria-labelledby="overview-heading">
              <h2 id="overview-heading" className="text-xl font-bold tracking-tight text-text">
                Overview
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
                {project.tagline} ({project.type}, {project.period}).
              </p>
              {project.status === 'in-progress' && (
                <p className="mt-3 rounded-xl border border-border bg-surface px-4 py-3 text-xs leading-relaxed text-muted sm:text-sm">
                  This project is currently <strong className="text-text">in progress</strong>
                  {project.slug === 'authentixai'
                    ? '. The stack and AI pipeline items—including Grad-CAM explainability—are planned and not yet implemented.'
                    : ' and actively under development.'}
                </p>
              )}
            </section>

            <section aria-labelledby="features-heading">
              <h2 id="features-heading" className="text-xl font-bold tracking-tight text-text">
                Key features
              </h2>
              <ul className="mt-3 space-y-2.5">
                {project.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-muted sm:text-base"
                  >
                    <CheckCircle2
                      size={16}
                      strokeWidth={1.75}
                      className="mt-1 shrink-0 text-text"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl border border-border bg-surface p-5">
              <TechStack stack={project.stack} />
            </section>
          </div>

          <nav
            aria-label="Project navigation"
            className="grid gap-4 border-t border-border pt-6 sm:grid-cols-2"
          >
            <div>
              {prevProject && (
                <Link
                  to={`/projects/${prevProject.slug}`}
                  className="group flex flex-col rounded-2xl border border-border bg-bg p-4 shadow-sm transition-colors hover:border-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg dark:bg-surface"
                >
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
                    <ArrowLeft size={14} strokeWidth={1.75} aria-hidden="true" />
                    <span>Previous project</span>
                  </span>
                  <span className="mt-1 text-sm font-semibold tracking-tight text-text">
                    {prevProject.title}
                  </span>
                </Link>
              )}
            </div>

            <div>
              {nextProject && (
                <Link
                  to={`/projects/${nextProject.slug}`}
                  className="group flex flex-col items-end rounded-2xl border border-border bg-bg p-4 text-right shadow-sm transition-colors hover:border-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg dark:bg-surface"
                >
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
                    <span>Next project</span>
                    <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span className="mt-1 text-sm font-semibold tracking-tight text-text">
                    {nextProject.title}
                  </span>
                </Link>
              )}
            </div>
          </nav>
        </Container>
      </article>
    </>
  )
}
