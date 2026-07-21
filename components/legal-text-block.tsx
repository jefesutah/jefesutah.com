import { Container } from '@/components/container'
import { AlertBox } from '@/components/alert-box'

export interface LegalSection {
  heading: string
  paragraphs: string[]
}

interface LegalTextBlockProps {
  title: string
  lastUpdated: string
  intro: string
  sections: LegalSection[]
}

export function LegalTextBlock({
  title,
  lastUpdated,
  intro,
  sections,
}: LegalTextBlockProps) {
  return (
    <section className="py-16 sm:py-20">
      <Container className="max-w-3xl">
        <p className="font-mono text-xs tracking-[0.16em] text-accent uppercase">
          Legal
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {title}
        </h1>
        <p className="mt-2 font-mono text-sm text-muted-foreground">
          Last updated: {lastUpdated}
        </p>

        <p className="mt-6 leading-relaxed text-muted-foreground">{intro}</p>

        <div className="mt-6">
          <AlertBox tone="info" title="Placeholder notice">
            This is placeholder legal text provided for layout purposes only. It
            is not legal advice. Replace it with language reviewed by qualified
            counsel before publishing.
          </AlertBox>
        </div>

        <div className="mt-10 flex flex-col gap-8">
          {sections.map((section, index) => (
            <div key={section.heading} className="flex flex-col gap-3">
              <h2 className="text-xl font-semibold text-foreground">
                {index + 1}. {section.heading}
              </h2>
              {section.paragraphs.map((paragraph, i) => (
                <p
                  key={i}
                  className="leading-relaxed text-muted-foreground"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
