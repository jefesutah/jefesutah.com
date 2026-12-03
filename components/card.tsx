import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface CardProps {
  children: ReactNode
  className?: string
  interactive?: boolean
  id?: string
}

export function Card({
  children,
  className,
  interactive = false,
  id,
}: CardProps) {
  return (
    <div
      id={id}
      className={cn(
        'rounded-xl border border-border bg-card p-6 text-card-foreground shadow-sm',
        interactive && 'transition-all hover:-translate-y-0.5 hover:shadow-md',
        className,
      )}
    >
      {children}
    </div>
  )
}
