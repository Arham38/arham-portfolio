import { useEffect, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { Dock } from '@/components/layout/Dock'
import { Footer } from '@/components/layout/Footer'
import { SkipToContent } from '@/components/layout/SkipToContent'

export interface LayoutProps {
  children: ReactNode
}

export function Layout({ children }: LayoutProps) {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1)
      const element = document.getElementById(targetId)
      if (element) {
        element.scrollIntoView()
        return
      }
    }

    window.scrollTo({ top: 0 })
  }, [pathname, hash])

  return (
    <div className="relative flex min-h-screen flex-col bg-bg text-text">
      <div
        aria-hidden="true"
        className="dot-grid-fade pointer-events-none absolute inset-x-0 top-0 h-56 sm:h-72"
      />
      <SkipToContent />
      <main id="main-content" tabIndex={-1} className="relative flex-1 focus:outline-none">
        {children}
      </main>
      <Footer />
      <Dock />
    </div>
  )
}
