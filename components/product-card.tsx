import { Card } from '@/components/card'
import { Badge } from '@/components/badge'
import { FeatureList } from '@/components/feature-list'
import type { Product } from '@/lib/products'
import { cn } from '@/lib/utils'

const accentBg: Record<Product['accent'], string> = {
  blue: 'bg-brand-blue/10 text-accent',
  green: 'bg-brand-green/10 text-brand-green',
  amber: 'bg-brand-amber/10 text-brand-amber',
}

const statusVariant: Record<Product['status'], Product['accent'] | 'neutral'> = {
  Available: 'green',
  'In development': 'amber',
  Concept: 'neutral',
}

export function ProductCard({ product }: { product: Product }) {
  const Icon = product.icon
  return (
    <Card interactive className="flex h-full flex-col gap-5" id={product.id}>
      <div className="flex items-start justify-between gap-3">
        <span
          aria-hidden="true"
          className={cn(
            'inline-flex size-12 items-center justify-center rounded-lg',
            accentBg[product.accent],
          )}
        >
          <Icon className="size-6" />
        </span>
        <Badge variant={statusVariant[product.status]}>{product.status}</Badge>
      </div>

      <div className="flex flex-col gap-1.5">
        <h3 className="text-xl font-bold tracking-tight text-foreground">
          {product.name}
        </h3>
        <p className="font-mono text-xs text-muted-foreground">
          {product.codename}
        </p>
        <p className="mt-1 text-sm font-medium text-accent">{product.tagline}</p>
      </div>

      <p className="text-sm leading-relaxed text-muted-foreground">
        {product.description}
      </p>

      <div className="mt-auto border-t border-border pt-5">
        <FeatureList items={product.features} />
      </div>
    </Card>
  )
}
