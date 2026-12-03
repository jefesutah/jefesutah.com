import type { Metadata } from 'next'
import { Blocks, Mail, MapPin, ShieldQuestion } from 'lucide-react'
import { withCanonical } from '@/lib/site'
import { Container } from '@/components/container'
import { Card } from '@/components/card'
import { Grid } from '@/components/grid'
import { CTAButton } from '@/components/cta-button'

export const metadata: Metadata = withCanonical('/contact', {
  title: 'Contact',
  description:
    'Get in touch with JEFES Utah LLC. Reach us by email for general questions, security reports, or partnerships.',
})

const channels = [
  {
    icon: Mail,
    title: 'General inquiries',
    detail: 'hello@jefesutah.com',
    href: 'mailto:hello@jefesutah.com',
    accent: 'text-accent bg-brand-blue/10',
  },
  {
    icon: Blocks,
    title: 'Custom builds',
    detail: 'PWA, web, or another form',
    href: 'mailto:hello@jefesutah.com?subject=Custom%20build',
    accent: 'text-brand-amber bg-brand-amber/10',
  },
  {
    icon: ShieldQuestion,
    title: 'Security & privacy',
    detail: 'security@jefesutah.com',
    href: 'mailto:security@jefesutah.com',
    accent: 'text-brand-green bg-brand-green/10',
  },
]

export default function ContactPage() {
  return (
    <section className="py-16 sm:py-20">
      <Container className="max-w-4xl">
        <p className="font-mono text-xs tracking-[0.16em] text-accent uppercase">
          Contact
        </p>
        <h1 className="mt-3 font-display text-5xl leading-[0.95] font-medium tracking-tight text-balance text-foreground sm:text-6xl">
          Let&apos;s talk
        </h1>
        <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
          MailguardAI-247, MissionConnect, and ReFrame are separate projects.
          Name the one you are writing about. For a new build — a progressive
          web app, a website, or something else — say that it is a custom
          build.
        </p>

        <Grid cols={3} className="mt-12">
          {channels.map((channel) => {
            const Icon = channel.icon
            return (
              <Card key={channel.title} className="flex flex-col gap-4">
                <span
                  aria-hidden="true"
                  className={`inline-flex size-11 items-center justify-center rounded-lg ${channel.accent}`}
                >
                  <Icon className="size-5" />
                </span>
                <div>
                  <h2 className="text-lg font-semibold text-foreground">
                    {channel.title}
                  </h2>
                  <a
                    href={channel.href}
                    className="mt-1 inline-block font-mono text-sm text-accent hover:underline"
                  >
                    {channel.detail}
                  </a>
                </div>
              </Card>
            )
          })}
        </Grid>

        <Card className="mt-6 flex flex-col gap-4">
          <span
            aria-hidden="true"
            className="inline-flex size-11 items-center justify-center rounded-lg bg-muted text-secondary"
          >
            <MapPin className="size-5" />
          </span>
          <div>
            <h2 className="text-lg font-semibold text-foreground">Mailing address</h2>
            <address className="mt-1 text-sm not-italic leading-relaxed text-muted-foreground">
              JEFES Utah LLC
              <br />
              Salt Lake City, Utah
              <br />
              United States
            </address>
          </div>
        </Card>

        <div className="mt-12 flex flex-col items-center gap-6 rounded-2xl border border-border bg-primary px-6 py-12 text-center text-primary-foreground">
          <h2 className="max-w-xl text-balance text-2xl font-bold tracking-tight">
            Prefer email? We usually reply within a business day.
          </h2>
          <CTAButton href="mailto:hello@jefesutah.com" variant="secondary" withArrow>
            Email us
          </CTAButton>
        </div>
      </Container>
    </section>
  )
}
