import { Container } from '@/components/container'
import { SectionHeader } from '@/components/section-header'

const milestones = [
  {
    year: '2023',
    title: 'JEFES Utah LLC founded',
    body: 'Established in Utah with a mission to build trustworthy technology, security-first, for everyday people.',
  },
  {
    year: '2024',
    title: 'MailguardAI-247 launched',
    body: 'Our round-the-clock inbox protection went live, bringing AI-driven phishing and impersonation defense to real users.',
  },
  {
    year: '2025',
    title: 'PinMe365 enters development',
    body: 'Work began on a consent-first location safety companion for families and teams who want to stay connected without surveillance.',
  },
  {
    year: '2026',
    title: 'Expanding the platform',
    body: 'New projects in identity protection and privacy-respecting automation build on the same security-first foundation.',
  },
]

export function TimelineSection() {
  return (
    <section className="border-t border-border bg-card py-20 sm:py-24">
      <Container>
        <SectionHeader
          eyebrow="Company Timeline"
          title="How we have grown"
        />
        <ol className="mt-12 flex flex-col">
          {milestones.map((milestone, index) => (
            <li key={milestone.year} className="flex gap-6">
              <div className="flex flex-col items-center">
                <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-primary font-mono text-sm font-bold text-primary-foreground">
                  {milestone.year}
                </span>
                {index < milestones.length - 1 && (
                  <span aria-hidden="true" className="my-1 w-px flex-1 bg-border" />
                )}
              </div>
              <div className="pb-10">
                <h3 className="text-lg font-semibold text-foreground">
                  {milestone.title}
                </h3>
                <p className="mt-1.5 max-w-xl leading-relaxed text-muted-foreground">
                  {milestone.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
