import type { ReactNode } from 'react'
import { Info, ShieldCheck, TriangleAlert } from 'lucide-react'
import { cn } from '@/lib/utils'

type AlertTone = 'info' | 'success' | 'warning'

interface AlertBoxProps {
  children: ReactNode
  title?: string
  tone?: AlertTone
  className?: string
}

const toneConfig: Record<
  AlertTone,
  { wrap: string; icon: typeof Info; iconColor: string }
> = {
  info: {
    wrap: 'border-brand-blue/30 bg-brand-blue/5',
    icon: Info,
    iconColor: 'text-accent',
  },
  success: {
    wrap: 'border-brand-green/30 bg-brand-green/5',
    icon: ShieldCheck,
    iconColor: 'text-brand-green',
  },
  warning: {
    wrap: 'border-brand-amber/30 bg-brand-amber/5',
    icon: TriangleAlert,
    iconColor: 'text-brand-amber',
  },
}

export function AlertBox({
  children,
  title,
  tone = 'info',
  className,
}: AlertBoxProps) {
  const { wrap, icon: Icon, iconColor } = toneConfig[tone]
  return (
    <div
      role="note"
      className={cn('flex gap-3 rounded-lg border p-4', wrap, className)}
    >
      <Icon className={cn('mt-0.5 size-5 shrink-0', iconColor)} aria-hidden="true" />
      <div className="text-sm leading-relaxed text-foreground">
        {title && <p className="mb-1 font-semibold">{title}</p>}
        <div className="text-muted-foreground">{children}</div>
      </div>
    </div>
  )
}
