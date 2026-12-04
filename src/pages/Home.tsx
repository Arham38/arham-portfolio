import { Helmet } from 'react-helmet-async'
import { About, Experience, Hero, Projects, Skills } from '@/components/sections'
import { Container, SectionHeading } from '@/components/ui'
import { profile } from '@/data/profile'

export function Home() {
  return (
    <>
      <Helmet>
        <title>{`${profile.name} — ${profile.titles.slice(0, 2).join(' | ')}`}</title>
        <meta name="description" content={profile.summary} />
      </Helmet>

      <Hero />
      <About />
      <Projects />
      <Experience />
      <Skills />

      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="border-t border-border py-16 md:py-24"
      >
        <Container>
          <SectionHeading
            id="contact-heading"
            eyebrow="Contact"
            title={profile.email}
            description={profile.availability}
          />
        </Container>
      </section>
    </>
  )
}
