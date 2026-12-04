import { Tag } from '@/components/ui'

export interface TechStackProps {
  stack: readonly string[]
  title?: string
}

export function TechStack({ stack, title = 'Tech stack' }: TechStackProps) {
  if (stack.length === 0) return null

  return (
    <div>
      <h2 className="text-xl font-semibold tracking-[-0.02em] text-text">{title}</h2>
      <div className="mt-4 flex flex-wrap gap-2">
        {stack.map((tech) => (
          <Tag key={tech}>{tech}</Tag>
        ))}
      </div>
    </div>
  )
}
