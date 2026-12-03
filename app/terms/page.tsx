import type { Metadata } from 'next'
import { LegalTextBlock, type LegalSection } from '@/components/legal-text-block'
import { withCanonical } from '@/lib/site'

export const metadata: Metadata = withCanonical('/terms', {
  title: 'Terms of Service',
  description:
    'The terms governing your use of JEFES Utah LLC products and services.',
})

const sections: LegalSection[] = [
  {
    heading: 'Acceptance of terms',
    paragraphs: [
      'By accessing or using any JEFES Utah LLC product or service, you agree to be bound by these Terms of Service. If you do not agree, please do not use our services.',
    ],
  },
  {
    heading: 'Use of services',
    paragraphs: [
      'You agree to use our services lawfully and not to misuse, disrupt, or attempt to gain unauthorized access to any part of our systems.',
    ],
  },
  {
    heading: 'Accounts',
    paragraphs: [
      'You are responsible for maintaining the confidentiality of your account credentials and for all activity that occurs under your account.',
    ],
  },
  {
    heading: 'Intellectual property',
    paragraphs: [
      'All content, trademarks, and software associated with our services are owned by JEFES Utah LLC or its licensors and are protected by applicable laws.',
    ],
  },
  {
    heading: 'Limitation of liability',
    paragraphs: [
      'Our services are provided on an "as is" basis. To the fullest extent permitted by law, JEFES Utah LLC is not liable for indirect or consequential damages arising from your use of the services.',
    ],
  },
  {
    heading: 'Changes to these terms',
    paragraphs: [
      'We may update these terms from time to time. Continued use of our services after changes take effect constitutes acceptance of the updated terms.',
    ],
  },
]

export default function TermsPage() {
  return (
    <LegalTextBlock
      title="Terms of Service"
      lastUpdated="January 2026"
      intro="These Terms of Service govern your access to and use of the products and services provided by JEFES Utah LLC."
      sections={sections}
    />
  )
}
