import { Compass, HeartHandshake, Lock, Users } from 'lucide-react'
import { Container } from '@/components/container'
import { SectionHeader } from '@/components/section-header'
import { Card } from '@/components/card'
import { Grid } from '@/components/grid'

const values = [
  {
    icon: Lock,
    title: 'Security by default',
    body: 'We treat protection as a starting point, not a feature. Every product decision begins with the question: how could this be misused, and how do we prevent it?',
  },
  {
    icon: Users,
    title: 'Built for real people',
    body: 'Our tools are designed for families, small teams, and everyday users — not just experts. Clarity and consent come before complexity.',
  },
  {
    icon: HeartHandshake,
    title: 'Earned trust',
    body: 'Trust is not assumed; it is earned through transparency, restraint with data, and doing what we say we will do.',
  },
  {
    icon: Compass,
    title: 'Do things right',
    body: 'We would rather ship the honest, well-built version than the fast, careless one. Craft and integrity guide the work.',
  },
]

export function MissionValuesSection() {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <SectionHeader
          eyebrow="Mission & Values"
          title="Technology that does right by the people who use it"
          description="We exist to make trustworthy software the norm — approachable, secure, and honest about how it works and what it does with your data."
          align="center"
        />
        <Grid cols={4} className="mt-12">
          {values.map((value) => {
            const Icon = value.icon
            return (
              <Card key={value.title} className="flex flex-col gap-4">
                <span
                  aria-hidden="true"
                  className="inline-flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary"
                >
                  <Icon className="size-5" />
                </span>
                <h3 className="text-lg font-semibold text-foreground">
                  {value.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {value.body}
                </p>
              </Card>
            )
          })}
        </Grid>
      </Container>
    </section>
  )
}
