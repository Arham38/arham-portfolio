import { Helmet } from 'react-helmet-async'
import { About, Contact, Experience, Hero, Projects, Skills } from '@/components/sections'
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
      <Contact />
    </>
  )
}
