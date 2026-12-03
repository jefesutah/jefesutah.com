import type { Metadata } from 'next'
import { Container } from '@/components/container'
import { withCanonical } from '@/lib/site'
import { ProductShowcase } from '@/components/product-showcase'
import { CTAButton } from '@/components/cta-button'

export const metadata: Metadata = withCanonical('/products', {
  title: 'Products',
  description:
    'MailguardAI-247, MissionConnect, and ReFrame are independent projects developed by JEFES Utah LLC. Each one has its own site.',
})

export default function ProductsPage() {
  return (
    <>
      <section className="border-b border-border bg-[#17202b] py-16 text-[#f6f1e8] sm:py-20">
        <Container className="max-w-3xl">
          <p className="font-mono text-xs tracking-[0.16em] text-[#e7b08a] uppercase">
            Products
          </p>
          <h1 className="mt-3 font-display text-5xl leading-[0.95] font-medium tracking-tight text-balance sm:text-6xl">
            Three independent projects.
          </h1>
          <p className="mt-6 text-pretty text-lg leading-relaxed text-[#d9d0c3]">
            JEFES Utah LLC develops each of these on its own. They do not share
            accounts or data. Continue on the project’s own site when you are
            ready.
          </p>
        </Container>
      </section>

      <ProductShowcase mode="detail" />

      <section className="pb-20">
        <Container>
          <div className="flex flex-col items-start gap-6 rounded-3xl border border-border bg-card px-7 py-12 sm:px-12 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <h2 className="font-display text-4xl leading-tight tracking-tight text-foreground">
                A question about one project.
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Name the project in your note. The others are separate, and the
                reply will stay with the one you asked about.
              </p>
            </div>
            <CTAButton href="/contact" withArrow>
              Contact us
            </CTAButton>
          </div>
        </Container>
      </section>
    </>
  )
}
