import { cn } from '@/lib/utils'

interface LogoProps {
  className?: string
  showWordmark?: boolean
}

export function Logo({ className, showWordmark = true }: LogoProps) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <span
        aria-hidden="true"
        className="inline-flex size-9 items-center justify-center rounded-lg bg-primary font-display text-xl leading-none text-primary-foreground"
      >
        J
      </span>
      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span className="text-base font-bold tracking-tight text-foreground">
            JEFES Utah
          </span>
          <span className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground uppercase">
            LLC
          </span>
        </span>
      )}
    </span>
  )
}
