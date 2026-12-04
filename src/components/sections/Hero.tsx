import { Download } from 'lucide-react'
import { BlurFade, Container } from '@/components/ui'
import { profile } from '@/data/profile'

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
}

export function Hero() {
  const avatarUrl: string | undefined = undefined
  const initials = getInitials(profile.name)

  return (
    <section className="pb-10 pt-16 sm:pb-12 sm:pt-24">
      <Container>
        <div className="flex flex-col-reverse items-start justify-between gap-6 sm:flex-row sm:items-center sm:gap-8">
          <div className="flex-1 space-y-3">
            <BlurFade inView={false} delay={0.04}>
              <h1 className="text-3xl font-bold tracking-tighter text-text sm:text-5xl sm:leading-[1.08]">
                Hi, I&apos;m {profile.name}
              </h1>
            </BlurFade>

            <BlurFade inView={false} delay={0.12}>
              <p className="max-w-[540px] text-base leading-relaxed text-muted sm:text-lg">
                MERN Stack Developer &amp; Software Engineering Student. I love building secure,
                scalable web applications.
              </p>
            </BlurFade>

            <BlurFade inView={false} delay={0.18} className="pt-1">
              <a
                href={profile.resumeUrl}
                download="Muhammad_Arham.pdf"
                className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-1.5 text-xs font-medium text-accent-fg shadow-sm transition-colors hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
              >
                <Download size={13} strokeWidth={2} aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </BlurFade>
          </div>

          <BlurFade inView={false} delay={0.16} className="shrink-0">
            <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border border-border bg-surface shadow-sm ring-2 ring-border/70 ring-offset-2 ring-offset-bg sm:h-28 sm:w-28">
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt={profile.name}
                  width={112}
                  height={112}
                  className="h-full w-full object-cover"
                />
              ) : (
                <span
                  aria-label={`${profile.name} avatar placeholder`}
                  className="select-none text-xl font-bold tracking-tighter text-muted sm:text-2xl"
                >
                  {initials}
                </span>
              )}
            </div>
          </BlurFade>
        </div>
      </Container>
    </section>
  )
}
