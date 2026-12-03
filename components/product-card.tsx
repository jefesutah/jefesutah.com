import { Card } from '@/components/card'
import { CTAButton } from '@/components/cta-button'
import { FeatureList } from '@/components/feature-list'
import type { Product } from '@/lib/products'
import { cn } from '@/lib/utils'

const accentBg: Record<Product['accent'], string> = {
  blue: 'bg-[#0f6e6b]/10 text-[#0f6e6b]',
  green: 'bg-[#2c6b45]/10 text-[#2c6b45]',
  amber: 'bg-[#9a5b12]/10 text-[#9a5b12]',
}

export function ProductCard({ product }: { product: Product }) {
  const Icon = product.icon
  return (
    <Card interactive className="flex h-full scroll-mt-24 flex-col gap-5" id={product.id}>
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
        <p className="font-mono text-xs text-muted-foreground">{product.domain}</p>
      </div>

      <div className="flex flex-col gap-1.5">
        <h3 className="font-display text-3xl leading-none tracking-tight text-foreground">
          {product.name}
        </h3>
        <p className="mt-1 text-sm font-medium text-foreground">{product.tagline}</p>
      </div>

      <p className="text-sm leading-relaxed text-muted-foreground">
        {product.description}
      </p>

      <div className="border-t border-border pt-5">
        <FeatureList items={product.features} className="text-sm" />
      </div>

      <div className="mt-auto pt-2">
        <CTAButton href={product.href} withArrow>
          Open {product.domain}
        </CTAButton>
      </div>
    </Card>
  )
}
