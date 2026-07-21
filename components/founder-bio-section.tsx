import { Container } from '@/components/container'
import { SectionHeader } from '@/components/section-header'
import { Card } from '@/components/card'
import { Badge } from '@/components/badge'

export function FounderBioSection() {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <SectionHeader
          eyebrow="Founder"
          title="Led by a builder who cares about doing things right"
        />
        <Card className="mt-10 flex flex-col gap-8 md:flex-row md:items-start">
          <div className="flex shrink-0 flex-col items-center gap-3 md:w-48">
            <span
              aria-hidden="true"
              className="inline-flex size-28 items-center justify-center rounded-2xl bg-primary text-3xl font-bold text-primary-foreground"
            >
              JE
            </span>
            <div className="text-center">
              <p className="font-semibold text-foreground">Founder</p>
              <p className="font-mono text-xs text-muted-foreground">
                JEFES Utah LLC
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap gap-2">
              <Badge variant="blue">Security</Badge>
              <Badge variant="green">Product</Badge>
              <Badge variant="amber">Engineering</Badge>
            </div>
            <p className="leading-relaxed text-muted-foreground">
              JEFES Utah LLC was founded on a simple frustration: too much
              software treats security and honesty as afterthoughts. After years
              of building and shipping systems, our founder set out to make
              tools that protect people by default — starting with the inbox and
              the map, two places where trust matters most.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              The company operates on a hands-on, craft-first philosophy: small,
              carefully built products, transparent about how they work, and
              relentlessly focused on the people who depend on them. Every
              release is measured against one question — does this do right by
              our users?
            </p>
          </div>
        </Card>
      </Container>
    </section>
  )
}
