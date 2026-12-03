import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Container } from '@/components/container'
import { CTAButton } from '@/components/cta-button'
import { products } from '@/lib/products'

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#17202b] text-[#f6f1e8]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(196,122,74,0.28),transparent_42%),radial-gradient(circle_at_bottom_right,rgba(15,110,107,0.22),transparent_36%)]"
      />
      <Container className="relative grid grid-cols-[minmax(0,1fr)] items-end gap-14 py-20 sm:py-24 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:py-28">
        <div className="min-w-0">
          <p className="font-mono text-xs tracking-[0.18em] text-[#e7b08a] uppercase">
            JEFES Utah LLC · Salt Lake City
          </p>
          <h1 className="mt-5 max-w-xl font-display text-[2.65rem] leading-[0.95] font-medium tracking-tight text-pretty sm:text-6xl lg:text-7xl">
            Independent projects.{' '}
            <span className="italic text-[#f0c7a4]">One company builds them.</span>
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-[#d9d0c3]">
            JEFES Utah LLC develops MailguardAI-247, MissionConnect, and
            ReFrame. Each one has its own site, its own users, and its own
            purpose. They do not share accounts or data.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <CTAButton href="/#highlights" variant="light" withArrow>
              See the projects
            </CTAButton>
            <CTAButton href="/about" variant="inverse">
              About the LLC
            </CTAButton>
          </div>
        </div>

        <ul className="flex min-w-0 flex-col gap-3">
          {products.map((product) => (
            <li key={product.id}>
              <Link
                href={`/#${product.id}`}
                className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 px-4 py-4 transition-colors hover:bg-white/10"
              >
                <span className="min-w-0 flex-1">
                  <span className="block font-mono text-[10px] tracking-[0.16em] text-[#e7b08a] uppercase">
                    Independent project
                  </span>
                  <span className="mt-1 block font-display text-2xl leading-none tracking-tight">
                    {product.name}
                  </span>
                  <span className="mt-1 block truncate text-sm text-[#d9d0c3]">
                    {product.domain}
                  </span>
                </span>
                <ArrowUpRight className="size-4 shrink-0 text-[#f6f1e8] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
