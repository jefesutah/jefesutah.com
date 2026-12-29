import { Container } from '@/components/container'
import { CTAButton } from '@/components/cta-button'
import { FeatureList } from '@/components/feature-list'
import { ProductArt } from '@/components/product-art'
import { SectionHeader } from '@/components/section-header'
import { products, type Product, type ProductPartnership } from '@/lib/products'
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
                  <div className="mt-auto flex flex-wrap gap-3 pt-2">
                    <CTAButton href={product.href} withArrow>
                      Open {product.domain}
                    </CTAButton>
                    {mode === 'detail' &&
                      product.links.map((link) => (
                        <CTAButton key={link.href} href={link.href} variant="secondary" withArrow>
                          {link.label}
                        </CTAButton>
                      ))}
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

              {product.partnership && (
                <Partnership partnership={product.partnership} detailed={mode === 'detail'} />
              )}
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}

function Partnership({
  partnership,
  detailed,
}: {
  partnership: ProductPartnership
  detailed: boolean
}) {
  const links = detailed ? partnership.links : partnership.links.slice(0, 1)

  return (
    <section
      id={partnership.id}
      aria-labelledby={`${partnership.id}-title`}
      className="scroll-mt-24 bg-[#12302f] p-7 text-[#f6f1e8] sm:p-10"
    >
      <p className="font-mono text-xs font-medium tracking-[0.16em] text-[#8fd3cc] uppercase">
        {partnership.eyebrow}
      </p>
      <h4
        id={`${partnership.id}-title`}
        className="mt-3 max-w-2xl font-display text-3xl leading-tight tracking-tight text-pretty sm:text-4xl"
      >
        {partnership.title}
      </h4>
      <p className="mt-4 max-w-3xl text-pretty leading-relaxed text-[#cfe0dd]">
        {partnership.description}
      </p>

      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {partnership.features.map((feature) => (
          <li key={feature.title} className="border-t border-white/15 pt-4">
            <h5 className="font-semibold">{feature.title}</h5>
            <p className="mt-2 text-sm leading-relaxed text-[#cfe0dd]">{feature.body}</p>
          </li>
        ))}
      </ul>

      {detailed && (
        <div className="mt-8">
          <h5 className="font-mono text-xs tracking-[0.16em] text-[#8fd3cc] uppercase">
            Editions partners resell
          </h5>
          <ul className="mt-3 grid gap-3 sm:grid-cols-3">
            {partnership.editions.map((edition) => (
              <li key={edition.title} className="rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="font-semibold">{edition.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-[#cfe0dd]">{edition.body}</p>
              </li>
            ))}
          </ul>
        </div>
      )}

      <p className="mt-8 max-w-3xl text-sm leading-relaxed text-[#cfe0dd]">{partnership.note}</p>

      <div className="mt-6 flex flex-wrap gap-3">
        <CTAButton href={partnership.primaryLink.href} variant="light" withArrow>
          {partnership.primaryLink.label}
        </CTAButton>
        {links.map((link) => (
          <CTAButton key={link.href} href={link.href} variant="inverse" withArrow>
            {link.label}
          </CTAButton>
        ))}
      </div>
    </section>
  )
}
