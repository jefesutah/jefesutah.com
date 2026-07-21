import type { Metadata } from 'next'
import { Container } from '@/components/container'
import { Grid } from '@/components/grid'
import { ProductCard } from '@/components/product-card'
import { CTAButton } from '@/components/cta-button'
import { products } from '@/lib/products'

export const metadata: Metadata = {
  title: 'Products',
  description:
    'Explore MailguardAI-247, PinMe365, and future projects from JEFES Utah LLC — trustworthy tools built with security at the core.',
}

export default function ProductsPage() {
  return (
    <>
      <section className="border-b border-border bg-card py-16 sm:py-20">
        <Container className="max-w-3xl">
          <p className="font-mono text-xs tracking-[0.16em] text-accent uppercase">
            Products
          </p>
          <h1 className="mt-3 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Tools that protect the things people care about
          </h1>
          <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
            Each product is designed for real people and built with security at
            the core — from your inbox to the people you love.
          </p>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <Grid cols={3}>
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </Grid>

          <div className="mt-14 flex flex-col items-center gap-6 rounded-2xl border border-border bg-muted px-6 py-12 text-center">
            <h2 className="max-w-xl text-balance text-2xl font-bold tracking-tight text-foreground">
              Interested in early access or partnerships?
            </h2>
            <p className="max-w-lg text-pretty leading-relaxed text-muted-foreground">
              Reach out and tell us what you are building or protecting. We are
              always glad to talk.
            </p>
            <CTAButton href="/contact" withArrow>
              Contact us
            </CTAButton>
          </div>
        </Container>
      </section>
    </>
  )
}
