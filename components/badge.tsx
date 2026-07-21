import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type BadgeVariant = 'blue' | 'green' | 'amber' | 'neutral'

interface BadgeProps {
  children: ReactNode
  className?: string
  variant?: BadgeVariant
}

const variantMap: Record<BadgeVariant, string> = {
  blue: 'bg-brand-blue/10 text-primary',
  green: 'bg-brand-green/10 text-brand-green',
  amber: 'bg-brand-amber/10 text-brand-amber',
  neutral: 'bg-muted text-muted-foreground',
}

export function Badge({ children, className, variant = 'blue' }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-xs font-medium tracking-tight',
        variantMap[variant],
        className,
      )}
    >
      {children}
    </span>
  )
}
