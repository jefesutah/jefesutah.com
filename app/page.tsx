import { HeroSection } from '@/components/hero-section'
import { MissionValuesSection } from '@/components/mission-values-section'
import { TrustSafetySection } from '@/components/trust-safety-section'
import { Container } from '@/components/container'
import { SectionHeader } from '@/components/section-header'
import { Grid } from '@/components/grid'
import { ProductCard } from '@/components/product-card'
import { CTAButton } from '@/components/cta-button'
import { products } from '@/lib/products'

export default function HomePage() {
  return (
    <>
      <HeroSection />

      <MissionValuesSection />

      <section className="border-t border-border bg-card py-20 sm:py-24">
        <Container>
          <SectionHeader
            eyebrow="Product Highlights"
            title="Trustworthy tools for the moments that matter"
            description="From protecting your inbox to keeping loved ones safe, our products are built to the same high standard."
            align="center"
          />
          <Grid cols={3} className="mt-12">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </Grid>
          <div className="mt-10 flex justify-center">
            <CTAButton href="/products" withArrow>
              See all products
            </CTAButton>
          </div>
        </Container>
      </section>

      <TrustSafetySection preview />

      <section className="py-20 sm:py-24">
        <Container>
          <div className="flex flex-col items-center gap-6 rounded-2xl border border-border bg-primary px-6 py-14 text-center text-primary-foreground">
            <h2 className="max-w-2xl text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              Have a question or want to work with us?
            </h2>
            <p className="max-w-xl text-pretty leading-relaxed text-primary-foreground/80">
              We would love to hear from you — whether you are a user, a partner,
              or just curious about how we build.
            </p>
            <CTAButton href="/contact" variant="secondary" withArrow>
              Get in touch
            </CTAButton>
          </div>
        </Container>
      </section>
    </>
  )
}
