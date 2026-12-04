import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, Github } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { Seo } from '@/components/layout'
import { Gallery, ProjectMeta, TechStack } from '@/components/project'
import { Button, Card, Container } from '@/components/ui'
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
        type="article"
      />

      <article className="py-16 md:py-24">
        <Container className="space-y-10">
          <div>
            <Button as="link" to="/#projects" variant="ghost" size="sm" className="-ml-3">
              <ArrowLeft size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>Back to projects</span>
            </Button>

            <div className="mt-6">
              <ProjectMeta period={project.period} type={project.type} status={project.status} />
            </div>

            <h1 className="mt-4 text-3xl font-semibold tracking-[-0.02em] text-text sm:text-4xl">
              {project.title}
            </h1>
            <p className="mt-3 max-w-prose text-base leading-7 text-muted">{project.tagline}</p>
          </div>

          <Gallery title={project.title} cover={project.cover} />

          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-8">
              <section aria-labelledby="overview-heading">
                <h2
                  id="overview-heading"
                  className="text-xl font-semibold tracking-[-0.02em] text-text"
                >
                  Overview
                </h2>
                <p className="mt-3 max-w-prose text-base leading-7 text-muted">
                  {project.tagline} ({project.type}, {project.period}).
                </p>
                {project.status === 'in-progress' && (
                  <p className="mt-3 max-w-prose rounded-lg border border-border bg-surface px-4 py-3 text-sm leading-6 text-muted">
                    This project is currently <strong className="text-text">in progress</strong>.
                    The stack and AI pipeline items—including Grad-CAM explainability—are planned
                    and not yet implemented.
                  </p>
                )}
              </section>

              <section aria-labelledby="features-heading">
                <h2
                  id="features-heading"
                  className="text-xl font-semibold tracking-[-0.02em] text-text"
                >
                  Key features
                </h2>
                <ul className="mt-4 space-y-3">
                  {project.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-3 text-base leading-7 text-muted"
                    >
                      <CheckCircle2
                        size={18}
                        strokeWidth={1.75}
                        className="mt-1.5 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <Card>
                <TechStack stack={project.stack} />
              </Card>

              {hasLinks && (
                <Card>
                  <h2 className="text-xl font-semibold tracking-[-0.02em] text-text">Links</h2>
                  <div className="mt-4 flex flex-col gap-2.5">
                    {project.links.github && (
                      <Button
                        as="a"
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="secondary"
                        className="w-full justify-between"
                      >
                        <span className="inline-flex items-center gap-2">
                          <Github size={16} strokeWidth={1.75} aria-hidden="true" />
                          <span>Source on GitHub</span>
                        </span>
                        <ExternalLink size={14} strokeWidth={1.75} aria-hidden="true" />
                      </Button>
                    )}

                    {project.links.live && (
                      <Button
                        as="a"
                        href={project.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="primary"
                        className="w-full justify-between"
                      >
                        <span>Live deployment</span>
                        <ExternalLink size={14} strokeWidth={1.75} aria-hidden="true" />
                      </Button>
                    )}
                  </div>
                </Card>
              )}
            </aside>
          </div>

          <nav
            aria-label="Project navigation"
            className="grid gap-4 border-t border-border pt-8 sm:grid-cols-2"
          >
            <div>
              {prevProject && (
                <Link
                  to={`/projects/${prevProject.slug}`}
                  className="group flex flex-col rounded-xl border border-border bg-surface p-4 transition-colors hover:border-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                >
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
                    <ArrowLeft size={14} strokeWidth={1.75} aria-hidden="true" />
                    <span>Previous project</span>
                  </span>
                  <span className="mt-1.5 text-sm font-semibold text-text transition-colors group-hover:text-accent">
                    {prevProject.title}
                  </span>
                </Link>
              )}
            </div>

            <div>
              {nextProject && (
                <Link
                  to={`/projects/${nextProject.slug}`}
                  className="group flex flex-col items-end rounded-xl border border-border bg-surface p-4 text-right transition-colors hover:border-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                >
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
                    <span>Next project</span>
                    <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span className="mt-1.5 text-sm font-semibold text-text transition-colors group-hover:text-accent">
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
