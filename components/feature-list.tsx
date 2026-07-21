import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

interface FeatureListProps {
  items: string[]
  className?: string
}

export function FeatureList({ items, className }: FeatureListProps) {
  return (
    <ul className={cn('flex flex-col gap-3', className)}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-green/15 text-brand-green"
          >
            <Check className="size-3.5" strokeWidth={3} />
          </span>
          <span className="leading-relaxed text-muted-foreground">{item}</span>
        </li>
      ))}
    </ul>
  )
}
