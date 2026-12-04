import { Helmet } from 'react-helmet-async'
import { ArrowLeft } from 'lucide-react'
import { Button, Container } from '@/components/ui'
import { profile } from '@/data/profile'

export function NotFound() {
  return (
    <>
      <Helmet>
        <title>{`Page not found — ${profile.name}`}</title>
      </Helmet>

      <section className="py-16 md:py-24">
        <Container>
          <p className="font-mono text-sm text-accent">404</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-[-0.02em] text-text sm:text-4xl">
            Page not found
          </h1>
          <p className="mt-3 max-w-prose text-base leading-7 text-muted">
            The page you requested does not exist.
          </p>
          <div className="mt-6">
            <Button as="link" to="/" variant="secondary">
              <ArrowLeft size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>Back to home</span>
            </Button>
          </div>
        </Container>
      </section>
    </>
  )
}
