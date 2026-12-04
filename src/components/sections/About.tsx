import { motion, useReducedMotion } from 'framer-motion'
import { GraduationCap, MapPin } from 'lucide-react'
import { Card, Container, SectionHeading, Tag } from '@/components/ui'
import { profile } from '@/data/profile'

export function About() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-border py-16 md:py-24"
    >
      <Container>
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
        >
          <SectionHeading
            id="about-heading"
            eyebrow="About"
            title="Engineering reliable full-stack web applications"
          />

          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
            <div className="max-w-prose space-y-4 text-base leading-7 text-muted lg:col-span-7">
              <p>
                I am a final-year Software Engineering student at {profile.education.school} and a
                MERN Stack Developer building full-stack web applications with React.js, Node.js,
                Express.js, MongoDB, and PostgreSQL (Supabase).
              </p>
              <p>
                I focus on secure, tested, and scalable architecture—implementing RESTful APIs, JWT
                authentication, Role-Based Access Control (RBAC), and automated testing across unit,
                integration, and end-to-end layers with Jest, Vitest, and Playwright. I am seeking a
                Full Stack or MERN Stack Developer internship.
              </p>
            </div>

            <div className="space-y-4 lg:col-span-5">
              <Card>
                <div className="flex items-center gap-2 text-sm font-medium text-accent">
                  <GraduationCap size={18} strokeWidth={1.75} aria-hidden="true" />
                  <span>Education</span>
                </div>

                <h3 className="mt-3 text-lg font-semibold tracking-[-0.02em] text-text">
                  {profile.education.school}
                </h3>
                <p className="mt-1 text-sm text-muted">{profile.education.degree}</p>

                <div className="mt-3 flex flex-wrap gap-2">
                  <Tag>{profile.education.period}</Tag>
                  <Tag>CGPA {profile.education.cgpa}</Tag>
                </div>

                <div className="mt-4 border-t border-border pt-4">
                  <p className="font-mono text-xs text-muted">Relevant coursework</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {profile.education.coursework.map((course) => (
                      <Tag key={course}>{course}</Tag>
                    ))}
                  </div>
                </div>
              </Card>

              <div className="flex items-center gap-2 px-1 text-sm text-muted">
                <MapPin
                  size={16}
                  strokeWidth={1.75}
                  className="shrink-0 text-accent"
                  aria-hidden="true"
                />
                <span>{profile.location}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
