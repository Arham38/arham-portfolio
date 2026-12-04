import { Seo } from '@/components/layout'
import {
  About,
  Contact,
  Education,
  Experience,
  Hero,
  Projects,
  Skills,
} from '@/components/sections'
import { profile } from '@/data/profile'
import { getPersonJsonLd } from '@/lib/seo'

export function Home() {
  return (
    <>
      <Seo
        title={`${profile.name} — ${profile.titles.slice(0, 2).join(' | ')}`}
        description={profile.summary}
        pathname="/"
        jsonLd={getPersonJsonLd()}
      />

      <Hero />
      <About />
      <Education />
      <Experience />
      <Skills />
      <Projects />
      <Contact />
    </>
  )
}
