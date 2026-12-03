import {
  Activity,
  Eye,
  FileCheck,
  MinusCircle,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react'
import { Container } from '@/components/container'
import { SectionHeader } from '@/components/section-header'
import { Card } from '@/components/card'
import { Grid } from '@/components/grid'
import { CTAButton } from '@/components/cta-button'

interface Pillar {
  icon: LucideIcon
  title: string
  body: string
}

export const trustPillars: Pillar[] = [
  {
    icon: ShieldCheck,
    title: 'Security by design',
    body: 'Threat modeling, encryption in transit and at rest, and least-privilege access are part of how each project is built, inside that project.',
  },
  {
    icon: MinusCircle,
    title: 'Minimal data access',
    body: 'We collect only what a feature genuinely needs, keep it for as long as it is useful, and give you control to delete it.',
  },
  {
    icon: Eye,
    title: 'Transparency',
    body: 'Plain-language policies and clear in-product signals mean you always know what is happening with your information.',
  },
  {
    icon: Activity,
    title: 'Continuous monitoring',
    body: 'Automated alerting and regular reviews help us detect, respond to, and learn from issues quickly.',
  },
  {
    icon: FileCheck,
    title: 'Compliance',
    body: 'We align our practices with recognized privacy and security standards and revisit them as regulations evolve.',
  },
]

interface TrustSafetySectionProps {
  preview?: boolean
}

export function TrustSafetySection({ preview = false }: TrustSafetySectionProps) {
  const pillars = preview ? trustPillars.slice(0, 3) : trustPillars

  return (
    <section className={preview ? 'bg-card py-20 sm:py-24' : 'py-4'}>
      <Container className={preview ? undefined : 'px-0 sm:px-0 lg:px-0'}>
        {preview && (
          <SectionHeader
            eyebrow="Trust & Safety"
            title="Protection is not a feature — it is the foundation"
            description="Every JEFES Utah product is built on a consistent set of security and privacy commitments."
            align="center"
          />
        )}
        <Grid cols={3} className={preview ? 'mt-12' : undefined}>
          {pillars.map((pillar) => {
            const Icon = pillar.icon
            return (
              <Card key={pillar.title} className="flex flex-col gap-4">
                <span
                  aria-hidden="true"
                  className="inline-flex size-11 items-center justify-center rounded-lg bg-brand-green/10 text-brand-green"
                >
                  <Icon className="size-5" />
                </span>
                <h3 className="text-lg font-semibold text-foreground">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {pillar.body}
                </p>
              </Card>
            )
          })}
        </Grid>
        {preview && (
          <div className="mt-10 flex justify-center">
            <CTAButton href="/trust-safety" variant="secondary" withArrow>
              Read our full approach
            </CTAButton>
          </div>
        )}
      </Container>
    </section>
  )
}
