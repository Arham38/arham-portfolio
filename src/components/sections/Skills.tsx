import { BlurFade, Container, Tag } from '@/components/ui'
import { skills } from '@/data/skills'

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="py-8 sm:py-10">
      <Container className="space-y-4">
        <BlurFade delay={0.04}>
          <h2
            id="skills-heading"
            className="text-xl font-bold tracking-tight text-text sm:text-2xl"
          >
            Skills
          </h2>
        </BlurFade>

        <div className="space-y-4">
          {skills.map((group, index) => (
            <BlurFade key={group.group} delay={0.06 + index * 0.03}>
              <div className="space-y-1.5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted">
                  {group.group}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <Tag key={item}>{item}</Tag>
                  ))}
                </div>
              </div>
            </BlurFade>
          ))}
        </div>
      </Container>
    </section>
  )
}
