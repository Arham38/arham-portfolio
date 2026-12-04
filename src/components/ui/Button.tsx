import {
  forwardRef,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type ReactNode,
} from 'react'
import { Link, type LinkProps } from 'react-router-dom'
import { cn } from '@/lib/cn'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'
type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonBaseProps {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
  children: ReactNode
}

type NativeButtonProps = ButtonBaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps> & {
    as?: 'button'
    to?: never
    href?: never
  }

type AnchorButtonProps = ButtonBaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonBaseProps> & {
    as: 'a'
    href: string
    to?: never
  }

type RouterLinkButtonProps = ButtonBaseProps &
  Omit<LinkProps, keyof ButtonBaseProps> & {
    as: 'link'
    to: string
    href?: never
  }

export type ButtonProps = NativeButtonProps | AnchorButtonProps | RouterLinkButtonProps

const variantStyles: Record<ButtonVariant, string> = {
  primary: 'bg-accent text-accent-fg hover:bg-accent-hover border border-transparent',
  secondary: 'bg-surface text-text border border-border hover:border-accent/40 hover:bg-bg',
  ghost: 'bg-transparent text-muted hover:text-text hover:bg-surface border border-transparent',
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 text-sm gap-1.5',
  md: 'h-10 px-4 text-sm gap-2',
  lg: 'h-11 px-5 text-base gap-2',
}

const baseStyles =
  'inline-flex items-center justify-center rounded-lg font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:pointer-events-none disabled:opacity-50 whitespace-nowrap'

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  function Button(props, ref) {
    if (props.as === 'a') {
      const { as: _as, variant = 'primary', size = 'md', className, children, ...rest } = props
      void _as
      return (
        <a
          ref={ref as React.ForwardedRef<HTMLAnchorElement>}
          className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
          {...rest}
        >
          {children}
        </a>
      )
    }

    if (props.as === 'link') {
      const { as: _as, variant = 'primary', size = 'md', className, children, ...rest } = props
      void _as
      return (
        <Link
          ref={ref as React.ForwardedRef<HTMLAnchorElement>}
          className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
          {...rest}
        >
          {children}
        </Link>
      )
    }

    const {
      as: _as,
      variant = 'primary',
      size = 'md',
      className,
      children,
      type = 'button',
      ...rest
    } = props
    void _as

    return (
      <button
        ref={ref as React.ForwardedRef<HTMLButtonElement>}
        type={type}
        className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
        {...rest}
      >
        {children}
      </button>
    )
  },
)
