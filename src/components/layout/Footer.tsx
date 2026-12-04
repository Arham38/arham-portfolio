import { Github, Linkedin, Mail } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { Container } from '@/components/ui'
import { NAV_ITEMS } from '@/lib/navigation'
import { profile } from '@/data/profile'

export function Footer() {
  const currentYear = new Date().getFullYear()
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    if (!isHome) return
    const target = document.getElementById(sectionId)
    if (target) {
      event.preventDefault()
      target.scrollIntoView()
      window.history.replaceState(null, '', `/#${sectionId}`)
    }
  }

  return (
    <footer className="border-t border-border bg-bg py-10">
      <Container className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-text">
            &copy; {currentYear} {profile.name}
          </p>
          <p className="mt-1 text-xs text-muted">Built with React, Vite &amp; Tailwind</p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.id}
              to={item.href}
              onClick={(event) => handleNavClick(event, item.id)}
              className="rounded text-sm text-muted transition-colors hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`mailto:${profile.email}`}
            aria-label="Send email"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-muted transition-colors hover:border-accent/40 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
          >
            <Mail size={16} strokeWidth={1.75} aria-hidden="true" />
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-muted transition-colors hover:border-accent/40 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
          >
            <Github size={16} strokeWidth={1.75} aria-hidden="true" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-muted transition-colors hover:border-accent/40 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
          >
            <Linkedin size={16} strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>
      </Container>
    </footer>
  )
}
