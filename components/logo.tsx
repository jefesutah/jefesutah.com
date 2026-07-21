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
        className="inline-flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="size-5"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Shield */}
          <path
            d="M12 2.5 4.5 5.5v5.2c0 4.4 3 8.5 7.5 10.3 4.5-1.8 7.5-5.9 7.5-10.3V5.5L12 2.5Z"
            fill="currentColor"
            fillOpacity="0.15"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {/* Checkmark */}
          <path
            d="m8.5 11.8 2.4 2.4 4.6-4.8"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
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
