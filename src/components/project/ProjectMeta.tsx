import { Calendar, FolderCode } from 'lucide-react'
import { Badge } from '@/components/ui'
import type { Project } from '@/types'

export interface ProjectMetaProps {
  period: Project['period']
  type: Project['type']
  status: Project['status']
}

export function ProjectMeta({ period, type, status }: ProjectMetaProps) {
  return (
    <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
      <span className="inline-flex items-center gap-1.5 font-mono text-xs">
        <FolderCode size={15} strokeWidth={1.75} className="text-accent" aria-hidden="true" />
        <span>{type}</span>
      </span>

      <span aria-hidden="true" className="text-border">
        /
      </span>

      <span className="inline-flex items-center gap-1.5 font-mono text-xs">
        <Calendar size={15} strokeWidth={1.75} className="text-accent" aria-hidden="true" />
        <span>{period}</span>
      </span>

      {status === 'in-progress' ? (
        <Badge variant="status" dot>
          In progress
        </Badge>
      ) : (
        <Badge variant="default">Completed</Badge>
      )}
    </div>
  )
}
