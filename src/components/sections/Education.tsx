import { GraduationCap } from 'lucide-react'
import { BlurFade, Container } from '@/components/ui'
import { profile } from '@/data/profile'

export function Education() {
  const courseworkText = profile.education.coursework
    .map((item) => (item === 'Object-Oriented Programming' ? 'OOP' : item))
    .join(', ')

  return (
    <section id="education" aria-labelledby="education-heading" className="py-6 sm:py-8">
      <Container className="space-y-4">
        <BlurFade delay={0.04}>
          <h2
            id="education-heading"
            className="text-xl font-bold tracking-tight text-text sm:text-2xl"
          >
            Education
          </h2>
        </BlurFade>

        <BlurFade delay={0.1}>
          <div className="flex items-start gap-3.5 sm:gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-text ring-1 ring-border/60 ring-offset-2 ring-offset-bg sm:h-12 sm:w-12">
              <GraduationCap size={20} strokeWidth={1.75} aria-hidden="true" />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold tracking-tight text-text sm:text-base">
                    <a
                      href="https://www.google.com/search?q=University+of+Central+Punjab"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-sm transition-colors hover:underline hover:decoration-muted/60 hover:underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                    >
                      {profile.education.school}
                    </a>
                    , Lahore
                  </h3>
                  <p className="mt-0.5 text-xs text-muted sm:text-sm">
                    Bachelor of Science in Software Engineering (BSSE), CGPA 3.13/4.00
                  </p>
                </div>

                <span className="shrink-0 text-xs tabular-nums text-muted sm:text-right sm:text-sm">
                  Oct 2023 - Jul 2027 (Expected)
                </span>
              </div>

              <p className="mt-2 text-xs leading-relaxed text-muted">
                <span className="font-medium text-text">Coursework:</span> {courseworkText}
              </p>
            </div>
          </div>
        </BlurFade>
      </Container>
    </section>
  )
}
