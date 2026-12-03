import type { Metadata } from 'next'
import { Container } from '@/components/container'
import { withCanonical } from '@/lib/site'
import { CTAButton } from '@/components/cta-button'
import { FounderBioSection } from '@/components/founder-bio-section'
import { TimelineSection } from '@/components/timeline-section'

export const metadata: Metadata = withCanonical('/about', {
  title: 'About',
  description:
    'JEFES Utah LLC develops MailguardAI-247, MissionConnect, and ReFrame as independent projects.',
})

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-border bg-card py-16 sm:py-20">
        <Container className="max-w-3xl">
          <p className="font-mono text-xs tracking-[0.16em] text-accent uppercase">
            About us
          </p>
          <h1 className="mt-3 font-display text-5xl leading-[0.95] font-medium tracking-tight text-balance text-foreground sm:text-6xl">
            The company behind three separate projects.
          </h1>
          <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
            JEFES Utah LLC develops MailguardAI-247, MissionConnect, and
            ReFrame. They are independent projects with different users and
            different websites. The LLC also takes custom builds — a
            progressive web app, a website, or another form — for anyone who
            needs something of their own.
          </p>
          <div className="mt-8">
            <CTAButton href="/custom" variant="secondary" withArrow>
              Custom builds
            </CTAButton>
          </div>
        </Container>
      </section>

      <FounderBioSection />
      <TimelineSection />
    </>
  )
}
