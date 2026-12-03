import { Building2, Split, Unlink } from 'lucide-react'
import { Container } from '@/components/container'
import { SectionHeader } from '@/components/section-header'
import { Card } from '@/components/card'
import { Grid } from '@/components/grid'

const points = [
  {
    icon: Split,
    title: 'Separate projects',
    body: 'MailguardAI-247, MissionConnect, and ReFrame are each their own product. They are not editions of one system.',
  },
  {
    icon: Unlink,
    title: 'Separate accounts and data',
    body: 'Signing in to one project does not sign you in to another. Their data stays inside that project.',
  },
  {
    icon: Building2,
    title: 'One developer',
    body: 'JEFES Utah LLC builds and operates each project. The company is the connection. The products are not.',
  },
]

export function MissionValuesSection() {
  return (
    <section className="border-t border-border py-20 sm:py-24">
      <Container>
        <SectionHeader
          eyebrow="The company"
          title="The LLC develops them. They stay independent."
          description="JEFES Utah LLC is a Utah company with three current projects, each with its own website and customers. It also takes custom builds that are not those projects."
        />
        <Grid cols={3} className="mt-12">
          {points.map((point) => {
            const Icon = point.icon
            return (
              <Card key={point.title} className="flex flex-col gap-4">
                <span
                  aria-hidden="true"
                  className="inline-flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary"
                >
                  <Icon className="size-5" />
                </span>
                <h3 className="text-lg font-semibold text-foreground">
                  {point.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {point.body}
                </p>
              </Card>
            )
          })}
        </Grid>
      </Container>
    </section>
  )
}
