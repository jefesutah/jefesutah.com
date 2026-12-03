import type { Metadata } from 'next'
import { Container } from '@/components/container'
import { withCanonical } from '@/lib/site'
import { TrustSafetySection } from '@/components/trust-safety-section'
import { AlertBox } from '@/components/alert-box'
import { CTAButton } from '@/components/cta-button'

export const metadata: Metadata = withCanonical('/trust-safety', {
  title: 'Trust & Safety',
  description:
    'How JEFES Utah LLC protects you: security by design, minimal data access, transparency, continuous monitoring, and compliance.',
})

export default function TrustSafetyPage() {
  return (
    <>
      <section className="border-b border-border bg-card py-16 sm:py-20">
        <Container className="max-w-3xl">
          <p className="font-mono text-xs tracking-[0.16em] text-accent uppercase">
            Trust &amp; Safety
          </p>
          <h1 className="mt-3 font-display text-5xl leading-[0.95] font-medium tracking-tight text-balance text-foreground sm:text-6xl">
            Each project keeps its own promises.
          </h1>
          <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
            MailguardAI-247, MissionConnect, and ReFrame are independent.
            Each publishes its own privacy policy and terms on its own site.
            This page is how JEFES Utah LLC handles company matters, and how
            it builds each project on its own.
          </p>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <TrustSafetySection />

          <div className="mt-14 flex flex-col gap-4">
            <AlertBox tone="success" title="Our promise on your data">
              We collect the minimum necessary to make a feature work, never sell
              your personal data, and give you the tools to review and delete it.
            </AlertBox>
            <AlertBox tone="warning" title="Reporting a vulnerability">
              Found something that looks off? Email us at
              security@jefesutah.com. We review every report and respond
              promptly.
            </AlertBox>
          </div>

          <div className="mt-14 flex flex-col items-center gap-6 rounded-2xl border border-border bg-primary px-6 py-12 text-center text-primary-foreground">
            <h2 className="max-w-xl text-balance text-2xl font-bold tracking-tight">
              Questions about how we handle security?
            </h2>
            <p className="max-w-lg text-pretty leading-relaxed text-primary-foreground/80">
              We are happy to walk you through our practices in more detail.
            </p>
            <CTAButton href="/contact" variant="secondary" withArrow>
              Talk to us
            </CTAButton>
          </div>
        </Container>
      </section>
    </>
  )
}
