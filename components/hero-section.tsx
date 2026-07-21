import { ShieldCheck } from 'lucide-react'
import { Container } from '@/components/container'
import { CTAButton } from '@/components/cta-button'
import { Badge } from '@/components/badge'

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-card">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,var(--brand-blue)/8%,transparent_55%)]"
      />
      <Container className="relative py-20 sm:py-28">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Badge variant="green">
            <ShieldCheck className="size-3.5" />
            Security at the core
          </Badge>
          <h1 className="mt-6 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Building software, systems, and services that do things right.
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            JEFES Utah LLC creates trustworthy technology — from inbox
            protection to location safety — designed for real people and built
            with security at the core.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <CTAButton href="/products" withArrow>
              Explore our products
            </CTAButton>
            <CTAButton href="/trust-safety" variant="secondary">
              How we protect you
            </CTAButton>
          </div>
        </div>
      </Container>
    </section>
  )
}
