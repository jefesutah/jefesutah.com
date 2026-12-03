import { HeroSection } from '@/components/hero-section'
import { MissionValuesSection } from '@/components/mission-values-section'
import { CustomBuildSection } from '@/components/custom-build-section'
import { Container } from '@/components/container'
import { ProductShowcase } from '@/components/product-showcase'
import { CTAButton } from '@/components/cta-button'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProductShowcase />
      <MissionValuesSection />
      <CustomBuildSection />

      <section className="py-20 sm:py-24">
        <Container>
          <div className="flex flex-col items-start gap-6 rounded-3xl bg-[#17202b] px-7 py-12 text-[#f6f1e8] sm:px-12 sm:py-14 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <h2 className="font-display text-4xl leading-tight tracking-tight sm:text-5xl">
                Write the company about one project.
              </h2>
              <p className="mt-4 leading-relaxed text-[#d9d0c3]">
                Say which project you mean. A note about one stays with that
                project.
              </p>
            </div>
            <CTAButton href="/contact" variant="light" withArrow>
              Get in touch
            </CTAButton>
          </div>
        </Container>
      </section>
    </>
  )
}
