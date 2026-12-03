import type { Metadata } from 'next'
import { Container } from '@/components/container'
import { withCanonical } from '@/lib/site'
import { CTAButton } from '@/components/cta-button'
import { customBuildMailto, customFormats, customSteps } from '@/lib/custom-builds'

export const metadata: Metadata = withCanonical('/custom', {
  title: 'Custom builds',
  description:
    'JEFES Utah LLC builds custom software for anyone who needs it: progressive web apps, websites, web apps, and other forms. Separate from its other projects.',
})

export default function CustomPage() {
  return (
    <>
      <section className="border-b border-border bg-[#17202b] py-16 text-[#f6f1e8] sm:py-20">
        <Container className="max-w-3xl">
          <p className="font-mono text-xs tracking-[0.16em] text-[#e7b08a] uppercase">
            Custom builds
          </p>
          <h1 className="mt-3 font-display text-5xl leading-[0.95] font-medium tracking-tight text-balance sm:text-6xl">
            Tell us the build. The form can follow.
          </h1>
          <p className="mt-6 text-pretty text-lg leading-relaxed text-[#d9d0c3]">
            JEFES Utah LLC takes custom work from anyone who wants something
            of their own. Progressive web apps and websites are familiar
            shapes. If you need a different one, say what it has to do. The
            work stays separate from MailguardAI-247, MissionConnect, and
            ReFrame.
          </p>
          <div className="mt-9">
            <CTAButton href={customBuildMailto} variant="light" withArrow>
              Email a custom build
            </CTAButton>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <h2 className="font-display text-4xl leading-tight tracking-tight text-foreground sm:text-5xl">
            Ways a project can start
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
            These are openings, not a menu you have to order from.
          </p>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {customFormats.map((format) => {
              const Icon = format.icon
              return (
                <li
                  key={format.title}
                  className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6"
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

          <ol className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-3">
            {customSteps.map((step, index) => (
              <li key={step.title} className="bg-card px-6 py-8 sm:px-8">
                <p className="font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase">
                  Step {index + 1}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-16 flex flex-col items-start gap-6 rounded-3xl bg-[#17202b] px-7 py-12 text-[#f6f1e8] sm:px-12 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <h2 className="font-display text-4xl leading-tight tracking-tight">
                Write hello@jefesutah.com
              </h2>
              <p className="mt-4 leading-relaxed text-[#d9d0c3]">
                Put “custom build” in the subject and describe who it is for.
                The LLC replies about that build.
              </p>
            </div>
            <CTAButton href={customBuildMailto} variant="light" withArrow>
              Start a custom build
            </CTAButton>
          </div>
        </Container>
      </section>
    </>
  )
}
