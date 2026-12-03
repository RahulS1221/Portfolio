import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '../lib/utils.ts'

type Variant = 'primary' | 'secondary' | 'ghost'

const variantClass: Record<Variant, string> = {
  primary: 'bg-accent text-on-accent hover:bg-accent-strong',
  secondary: 'border border-border text-text hover:border-text',
  ghost: 'px-0 text-muted underline decoration-border underline-offset-4 hover:text-text hover:decoration-text',
}

const baseClass =
  'inline-flex min-h-11 items-center justify-center gap-2 px-4 text-sm transition-colors'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
}

export function Button({ variant = 'primary', className, type = 'button', ...props }: ButtonProps) {
  return <button type={type} className={cn(baseClass, variantClass[variant], className)} {...props} />
}

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant
  href: string
  children: ReactNode
}

export function ButtonLink({ variant = 'primary', className, href, children, ...props }: ButtonLinkProps) {
  const external = href.startsWith('http')
  return (
    <a
      href={href}
      className={cn(baseClass, variantClass[variant], className)}
      {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
      {...props}
    >
      {children}
      {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
    </a>
  )
}
