import { Container } from '@/components/container'
import { CTAButton } from '@/components/cta-button'
import { FeatureList } from '@/components/feature-list'
import { ProductArt } from '@/components/product-art'
import { SectionHeader } from '@/components/section-header'
import { products, type Product } from '@/lib/products'
import { cn } from '@/lib/utils'

const wash: Record<Product['accent'], string> = {
  blue: 'bg-[#e7f2f1]',
  amber: 'bg-[#f8efe4]',
  green: 'bg-[#e7f0e8]',
}

const kicker: Record<Product['accent'], string> = {
  blue: 'text-[#0f6e6b]',
  amber: 'text-[#9a5b12]',
  green: 'text-[#2c6b45]',
}

export function ProductShowcase({
  mode = 'highlight',
}: {
  mode?: 'highlight' | 'detail'
}) {
  return (
    <section
      id={mode === 'highlight' ? 'highlights' : undefined}
      className="py-20 sm:py-24"
    >
      <Container>
        {mode === 'highlight' && (
          <SectionHeader
            eyebrow="Independent projects"
            title="Developed separately. Introduced here."
            description="JEFES Utah LLC builds each project on its own. This page is a directory. The product lives on its own site."
          />
        )}

        <div className={cn('flex flex-col gap-16 sm:gap-20', mode === 'highlight' && 'mt-14')}>
          {products.map((product) => (
            <article
              key={product.id}
              id={product.id}
              className="scroll-mt-24 overflow-hidden rounded-3xl border border-border bg-card shadow-sm"
            >
              <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-2">
                <div className="flex min-w-0 flex-col gap-5 p-7 sm:p-10">
                  <div className="flex flex-col gap-2">
                    <p className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
                      Independent project of JEFES Utah LLC
                    </p>
                    <p
                      className={cn(
                        'font-mono text-xs font-medium tracking-[0.16em] uppercase',
                        kicker[product.accent],
                      )}
                    >
                      {product.kicker}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-display text-4xl leading-none tracking-tight text-pretty text-foreground sm:text-5xl">
                      {product.name}
                    </h3>
                    <p className="mt-3 text-lg text-foreground">{product.tagline}</p>
                  </div>
                  <p className="text-pretty leading-relaxed text-muted-foreground">
                    {product.description}
                  </p>
                  <p className="text-sm font-medium text-foreground">
                    {product.audience}
                  </p>
                  <FeatureList items={product.features} className="text-sm" />
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {mode === 'detail' ? product.note : product.summary}
                  </p>
                  <div className="mt-auto pt-2">
                    <CTAButton href={product.href} withArrow>
                      Open {product.domain}
                    </CTAButton>
                  </div>
                </div>
                <div className={cn('min-h-72', wash[product.accent])}>
                  <ProductArt id={product.id} className="h-full" />
                </div>
              </div>

              {mode === 'detail' && (
                <ol className="grid gap-px border-t border-border bg-border sm:grid-cols-3">
                  {product.steps.map((step, index) => (
                    <li key={step.title} className="bg-card px-6 py-6 sm:px-8">
                      <p className="font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase">
                        Step {index + 1}
                      </p>
                      <h4 className="mt-2 text-lg font-semibold text-foreground">
                        {step.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {step.body}
                      </p>
                    </li>
                  ))}
                </ol>
              )}
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
