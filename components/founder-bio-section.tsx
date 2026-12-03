import { Container } from '@/components/container'
import { SectionHeader } from '@/components/section-header'
import { Card } from '@/components/card'

export function FounderBioSection() {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <SectionHeader
          eyebrow="Founder"
          title="A company that keeps its projects separate."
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
            <p className="leading-relaxed text-muted-foreground">
              JEFES Utah LLC develops software projects that stand alone.
              MailguardAI-247, MissionConnect, and ReFrame share a developer.
              They do not share a product, an account, or a customer list.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              Each project has its own site and its own responsibility to the
              people who use it. The company answers for the project you are
              asking about.
            </p>
          </div>
        </Card>
      </Container>
    </section>
  )
}
