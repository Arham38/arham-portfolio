import { BlurFade, Container } from '@/components/ui'
import { profile } from '@/data/profile'

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-8 sm:py-10">
      <Container className="space-y-3">
        <BlurFade delay={0.04}>
          <h2 id="about-heading" className="text-xl font-bold tracking-tight text-text sm:text-2xl">
            About
          </h2>
        </BlurFade>

        <BlurFade delay={0.1} className="space-y-3 text-sm leading-relaxed text-muted sm:text-base">
          <p>{profile.summary}</p>
          <p>
            I am seeking a Full Stack or MERN Stack Developer internship to build secure, scalable
            web applications.
          </p>
        </BlurFade>
      </Container>
    </section>
  )
}
