import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

type CTAVariant = 'primary' | 'secondary' | 'ghost'

interface CTAButtonProps {
  href: string
  children: ReactNode
  variant?: CTAVariant
  className?: string
  withArrow?: boolean
}

const variantMap: Record<CTAVariant, string> = {
  primary:
    'bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm',
  secondary:
    'bg-card text-foreground border border-border hover:bg-muted',
  ghost: 'text-foreground hover:bg-muted',
}

export function CTAButton({
  href,
  children,
  variant = 'primary',
  className,
  withArrow = false,
}: CTAButtonProps) {
  const isExternal = href.startsWith('http') || href.startsWith('mailto:')
  const classes = cn(
    'group inline-flex h-11 items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
    variantMap[variant],
    className,
  )
  const content = (
    <>
      {children}
      {withArrow && (
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
      )}
    </>
  )

  if (isExternal) {
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    )
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  )
}
