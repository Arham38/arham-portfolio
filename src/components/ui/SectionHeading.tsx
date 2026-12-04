import { cn } from '@/lib/cn'

export interface SectionHeadingProps {
  eyebrow?: string
  title: string
  description?: string
  id?: string
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  id,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn('max-w-prose', className)}>
      {eyebrow && (
        <p className="mb-2 font-mono text-xs font-medium uppercase tracking-wider text-accent">
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className="text-2xl font-semibold tracking-[-0.02em] text-text sm:text-[32px] sm:leading-[1.2]"
      >
        {title}
      </h2>
      {description && <p className="mt-3 text-base leading-7 text-muted">{description}</p>}
    </div>
  )
}
