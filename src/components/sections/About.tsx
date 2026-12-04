import { BlurFade, Container } from '@/components/ui'

const emphasisClass =
  'font-medium text-text underline decoration-muted/50 decoration-[1.5px] underline-offset-4'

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
            <span className={emphasisClass}>University of Central Punjab</span> and a{' '}
            <span className={emphasisClass}>MERN Stack Developer</span> building full-stack web
            applications with{' '}
            <span className={emphasisClass}>
              React.js, Node.js, Express.js, MongoDB and PostgreSQL (Supabase)
            </span>
            . I&apos;m experienced in{' '}
            <span className={emphasisClass}>
              RESTful APIs, JWT authentication, Role-Based Access Control (RBAC)
            </span>{' '}
            and automated testing with{' '}
            <span className={emphasisClass}>Jest, Vitest and Playwright</span>. I&apos;m currently
            looking for a{' '}
            <span className={emphasisClass}>Full Stack / MERN Stack Developer internship</span>.
          </p>
        </BlurFade>
      </Container>
    </section>
  )
}
