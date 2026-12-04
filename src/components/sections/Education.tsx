import { BlurFade, Card, Container, Tag } from '@/components/ui'
import { profile } from '@/data/profile'

export function Education() {
  return (
    <section id="education" aria-labelledby="education-heading" className="py-8 sm:py-10">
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
          <Card className="p-5 sm:p-6">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-base font-semibold tracking-tight text-text">
                  {profile.education.school}
                </h3>
                <p className="text-sm text-muted">
                  {profile.education.degree} · CGPA {profile.education.cgpa}
                </p>
              </div>
              <span className="font-mono text-xs text-muted">{profile.education.period}</span>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {profile.education.coursework.map((course) => (
                <Tag key={course}>{course}</Tag>
              ))}
            </div>
          </Card>
        </BlurFade>
      </Container>
    </section>
  )
}
