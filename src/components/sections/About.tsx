import type { ReactNode } from 'react'
import { BlurFade, Container } from '@/components/ui'

const emphasisLinkClass =
  'font-medium text-text underline decoration-muted/50 decoration-[1.5px] underline-offset-4 transition-colors hover:decoration-accent focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg'

function DocLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={emphasisLinkClass}>
      {children}
    </a>
  )
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-6 sm:py-8">
      <Container className="space-y-3">
        <BlurFade delay={0.04}>
          <h2 id="about-heading" className="text-xl font-bold tracking-tight text-text sm:text-2xl">
            About
          </h2>
        </BlurFade>

        <BlurFade delay={0.1}>
          <p className="text-sm leading-relaxed text-muted sm:text-base">
            I&apos;m a final-year Software Engineering student at the{' '}
            <DocLink href="https://www.google.com/search?q=University+of+Central+Punjab">
              University of Central Punjab
            </DocLink>{' '}
            and a{' '}
            <DocLink href="https://www.mongodb.com/resources/languages/mern-stack">
              MERN Stack Developer
            </DocLink>{' '}
            building full-stack web applications with{' '}
            <DocLink href="https://react.dev/">React.js</DocLink>,{' '}
            <DocLink href="https://nodejs.org/docs/latest/api/">Node.js</DocLink>,{' '}
            <DocLink href="https://expressjs.com/">Express.js</DocLink>,{' '}
            <DocLink href="https://www.mongodb.com/docs/">MongoDB</DocLink> and{' '}
            <DocLink href="https://www.postgresql.org/docs/">PostgreSQL</DocLink> (
            <DocLink href="https://supabase.com/docs">Supabase</DocLink>). I&apos;m experienced in{' '}
            <DocLink href="https://developer.mozilla.org/en-US/docs/Glossary/REST">
              RESTful APIs
            </DocLink>
            , <DocLink href="https://jwt.io/introduction">JWT authentication</DocLink>,{' '}
            <DocLink href="https://auth0.com/docs/manage-users/access-control/rbac">
              Role-Based Access Control (RBAC)
            </DocLink>{' '}
            and automated testing with{' '}
            <DocLink href="https://jestjs.io/docs/getting-started">Jest</DocLink>,{' '}
            <DocLink href="https://vitest.dev/guide/">Vitest</DocLink> and{' '}
            <DocLink href="https://playwright.dev/docs/intro">Playwright</DocLink>. I&apos;m
            currently looking for a{' '}
            <a href="#contact" className={emphasisLinkClass}>
              Full Stack / MERN Stack Developer internship
            </a>
            .
          </p>
        </BlurFade>
      </Container>
    </section>
  )
}
