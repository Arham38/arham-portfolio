import { Helmet } from 'react-helmet-async'
import { About, Hero, Projects } from '@/components/sections'
import { Container, SectionHeading, Tag } from '@/components/ui'
import { experience } from '@/data/experience'
import { profile } from '@/data/profile'
import { skills } from '@/data/skills'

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

      <section
        id="experience"
        aria-labelledby="experience-heading"
        className="border-t border-border py-16 md:py-24"
      >
        <Container>
          <SectionHeading
            id="experience-heading"
            eyebrow="Experience"
            title={experience[0]?.title ?? 'Experience'}
            description={
              experience[0] ? `${experience[0].company} · ${experience[0].period}` : undefined
            }
          />
        </Container>
      </section>

      <section
        id="skills"
        aria-labelledby="skills-heading"
        className="border-t border-border py-16 md:py-24"
      >
        <Container>
          <SectionHeading id="skills-heading" eyebrow="Skills" title="Technical stack" />
          <div className="mt-6 flex flex-wrap gap-2">
            {skills
              .slice(0, 3)
              .flatMap((group) =>
                group.items
                  .slice(0, 3)
                  .map((item) => <Tag key={`${group.group}-${item}`}>{item}</Tag>),
              )}
          </div>
        </Container>
      </section>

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
