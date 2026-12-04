import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Download, Menu, X } from 'lucide-react'
import { Button, Container } from '@/components/ui'
import { ThemeToggle } from '@/components/layout/ThemeToggle'
import { useActiveSection } from '@/hooks/useActiveSection'
import { cn } from '@/lib/cn'
import { NAV_ITEMS, SECTION_IDS } from '@/lib/navigation'
import { profile } from '@/data/profile'

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const isHome = location.pathname === '/'
  const activeSection = useActiveSection(SECTION_IDS, isHome)

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname, location.hash])

  useEffect(() => {
    if (!mobileOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mobileOpen])

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    setMobileOpen(false)

    if (isHome) {
      const target = document.getElementById(sectionId)
      if (target) {
        event.preventDefault()
        target.scrollIntoView()
        window.history.replaceState(null, '', `/#${sectionId}`)
      }
      return
    }

    event.preventDefault()
    navigate(`/#${sectionId}`)
  }

  const handleBrandClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    setMobileOpen(false)
    if (isHome) {
      event.preventDefault()
      window.scrollTo({ top: 0 })
      if (location.hash) {
        window.history.replaceState(null, '', '/')
      }
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/85 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          to="/"
          onClick={handleBrandClick}
          className="inline-flex items-center gap-2 rounded-md text-sm font-semibold tracking-[-0.01em] text-text transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
        >
          <span>{profile.name}</span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = isHome && activeSection === item.id
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(event) => handleNavClick(event, item.id)}
                aria-current={isActive ? 'location' : undefined}
                className={cn(
                  'rounded-md px-3 py-1.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg',
                  isActive
                    ? 'bg-accent-soft text-accent'
                    : 'text-muted hover:bg-surface hover:text-text',
                )}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          <Button
            as="a"
            href={profile.resumeUrl}
            download
            variant="secondary"
            size="sm"
            className="h-9"
          >
            <Download size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>Resume</span>
          </Button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-text transition-colors hover:border-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
          >
            {mobileOpen ? (
              <X size={18} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu size={18} strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      {mobileOpen && (
        <div id="mobile-nav" className="border-t border-border bg-bg px-4 pb-4 pt-3 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = isHome && activeSection === item.id
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(event) => handleNavClick(event, item.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={cn(
                    'rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg',
                    isActive
                      ? 'bg-accent-soft text-accent'
                      : 'text-muted hover:bg-surface hover:text-text',
                  )}
                >
                  {item.label}
                </a>
              )
            })}
          </nav>
          <div className="mt-3 border-t border-border pt-3">
            <Button
              as="a"
              href={profile.resumeUrl}
              download
              variant="secondary"
              size="md"
              className="w-full"
            >
              <Download size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>Resume</span>
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
