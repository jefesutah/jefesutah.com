import type { Metadata } from 'next'
import { Container } from '@/components/container'
import { FounderBioSection } from '@/components/founder-bio-section'
import { TimelineSection } from '@/components/timeline-section'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Learn about JEFES Utah LLC — our founder, our story, and the security-first philosophy behind everything we build.',
}

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-border bg-card py-16 sm:py-20">
        <Container className="max-w-3xl">
          <p className="font-mono text-xs tracking-[0.16em] text-accent uppercase">
            About us
          </p>
          <h1 className="mt-3 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            A small company with a serious commitment to trust
          </h1>
          <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
            JEFES Utah LLC builds software, systems, and services that put
            security and honesty first. We focus on a handful of products,
            build them carefully, and are transparent about how they work.
          </p>
        </Container>
      </section>

      <FounderBioSection />
      <TimelineSection />
    </>
  )
}
