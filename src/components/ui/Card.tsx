import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/cn'

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  interactive?: boolean
  children: ReactNode
}

export function Card({ interactive = false, className, children, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-xl border border-border bg-surface p-6',
        interactive &&
          'transition-[border-color,transform] duration-200 ease-out hover:-translate-y-0.5 hover:border-accent/40 motion-reduce:hover:translate-y-0',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}
