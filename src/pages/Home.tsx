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
import { getPersonJsonLd, HOME_DESCRIPTION, HOME_TITLE } from '@/lib/seo'

export function Home() {
  return (
    <>
      <Seo
        title={HOME_TITLE}
        description={HOME_DESCRIPTION}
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
