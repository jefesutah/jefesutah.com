import { Container } from '@/components/container'
import { CTAButton } from '@/components/cta-button'
import { SectionHeader } from '@/components/section-header'
import { customBuildMailto, customFormats } from '@/lib/custom-builds'

export function CustomBuildSection() {
  return (
    <section id="custom" className="scroll-mt-24 border-t border-border bg-card py-20 sm:py-24">
      <Container>
        <SectionHeader
          eyebrow="Custom builds"
          title="Need something of your own?"
          description="JEFES Utah LLC takes custom work for anyone who wants it. A progressive web app, a website, a web app, or another build you can describe. This work is separate from MailguardAI-247, MissionConnect, and ReFrame."
        />
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {customFormats.map((format) => {
            const Icon = format.icon
            return (
              <li
                key={format.title}
                className="flex flex-col gap-4 rounded-2xl border border-border bg-background p-6"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex size-11 items-center justify-center rounded-lg bg-[#17202b] text-[#f6f1e8]"
                >
                  <Icon className="size-5" />
                </span>
                <h3 className="text-lg font-semibold text-foreground">
                  {format.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {format.body}
                </p>
              </li>
            )
          })}
        </ul>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <CTAButton href={customBuildMailto} withArrow>
            Start a custom build
          </CTAButton>
          <CTAButton href="/custom" variant="secondary">
            How a build starts
          </CTAButton>
        </div>
      </Container>
    </section>
  )
}
