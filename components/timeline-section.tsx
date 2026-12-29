import { Container } from '@/components/container'
import { SectionHeader } from '@/components/section-header'

const milestones = [
  {
    year: '2023',
    title: 'JEFES Utah LLC founded',
    body: 'Established in Utah. Projects that follow are developed on their own, under the same company.',
  },
  {
    year: '2024',
    title: 'MailguardAI-247',
    body: 'A separate email-security project. It later becomes Email Threat Detection & Response for individuals, small businesses, and MSP partners, on its own site at mailguardai247.com.',
  },
  {
    year: '2026',
    title: 'MissionConnect',
    body: 'A separate missionary journal and family follower feed, where missionaries approve who follows them, at missionconnect.app.',
  },
  {
    year: '2026',
    title: 'ReFrame',
    body: 'A separate project for photo-based Campaigns that turn real-world engagement into opportunity, at doreframe.com.',
  },
]

export function TimelineSection() {
  return (
    <section className="border-t border-border bg-card py-20 sm:py-24">
      <Container>
        <SectionHeader
          eyebrow="Timeline"
          title="Independent projects from one company"
        />
        <ol className="mt-12 flex flex-col">
          {milestones.map((milestone, index) => (
            <li key={milestone.title} className="flex gap-6">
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
