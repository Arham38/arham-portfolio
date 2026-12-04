import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/cn'

export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode
}

export function Tag({ className, children, ...props }: TagProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md border border-border bg-bg px-2.5 py-0.5 font-mono text-xs text-muted',
        className,
      )}
      {...props}
    >
      {children}
    </span>
  )
}
