import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/cn'

export type BadgeVariant = 'default' | 'accent' | 'status'

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
  dot?: boolean
  children: ReactNode
}

const variantStyles: Record<BadgeVariant, string> = {
  default: 'border-border bg-surface text-muted',
  accent: 'border-accent/30 bg-accent-soft text-accent',
  status: 'border-amber-500/30 bg-amber-500/10 text-amber-800 dark:text-amber-300',
}

export function Badge({
  variant = 'default',
  dot = false,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium',
        variantStyles[variant],
        className,
      )}
      {...props}
    >
      {dot && (
        <span
          aria-hidden="true"
          className={cn(
            'h-1.5 w-1.5 rounded-full',
            variant === 'status'
              ? 'bg-amber-600 dark:bg-amber-400'
              : variant === 'accent'
                ? 'bg-accent'
                : 'bg-emerald-600 dark:bg-emerald-400',
          )}
        />
      )}
      {children}
    </span>
  )
}
