import { ArrowUpRight, Download } from 'lucide-react'
import { Badge, Button, Card, Container, SectionHeading, Tag } from '@/components/ui'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'
import { skills } from '@/data/skills'

function PrimitiveShowcase({
  modeLabel,
  themeAttr,
}: {
  modeLabel: string
  themeAttr: 'light' | 'dark'
}) {
  const sampleProject = projects[3]
  const sampleSkills = skills[0]?.items.slice(0, 4) ?? []

  return (
    <div
      data-theme={themeAttr}
      className="rounded-xl border border-border bg-bg p-6 text-text sm:p-8"
    >
      <div className="flex items-center justify-between border-b border-border pb-4">
        <span className="font-mono text-xs uppercase tracking-wider text-muted">{modeLabel}</span>
        <Badge variant="accent">Preview</Badge>
      </div>

      <div className="mt-6 space-y-8">
        <div>
          <p className="mb-3 font-mono text-xs text-muted">Buttons</p>
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary" size="sm">
              Primary sm
            </Button>
            <Button variant="primary" size="md">
              Primary md
            </Button>
            <Button variant="secondary" size="md">
              <Download size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>Secondary</span>
            </Button>
            <Button variant="ghost" size="md">
              Ghost
            </Button>
            <Button as="link" to="/" variant="secondary" size="lg">
              <span>Link lg</span>
              <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </Button>
          </div>
        </div>

        <div>
          <p className="mb-3 font-mono text-xs text-muted">Badges &amp; Tags</p>
          <div className="flex flex-wrap items-center gap-2">
            <Badge dot>{profile.availability}</Badge>
            <Badge variant="accent">Accent</Badge>
            <Badge variant="status" dot>
              In progress
            </Badge>
            {sampleSkills.map((item) => (
              <Tag key={item}>{item}</Tag>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-3 font-mono text-xs text-muted">Card &amp; SectionHeading</p>
          <SectionHeading
            eyebrow={sampleProject?.type}
            title={sampleProject?.title ?? profile.name}
            description={sampleProject?.tagline}
          />
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Card>
              <h3 className="text-xl font-semibold tracking-[-0.02em] text-text">Static Card</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{profile.education.school}</p>
            </Card>
            <Card interactive>
              <h3 className="text-xl font-semibold tracking-[-0.02em] text-text">
                Interactive Card
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">{profile.education.degree}</p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export function DesignSystem() {
  return (
    <section className="py-16 md:py-24">
      <Container className="space-y-8">
        <SectionHeading
          eyebrow="Dev Preview"
          title="Design System Primitives"
          description={profile.name}
        />

        <div className="grid gap-8">
          <PrimitiveShowcase modeLabel="Light theme" themeAttr="light" />
          <PrimitiveShowcase modeLabel="Dark theme" themeAttr="dark" />
        </div>
      </Container>
    </section>
  )
}
