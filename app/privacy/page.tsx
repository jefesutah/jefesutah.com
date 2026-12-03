import type { Metadata } from 'next'
import { LegalTextBlock, type LegalSection } from '@/components/legal-text-block'
import { withCanonical } from '@/lib/site'

export const metadata: Metadata = withCanonical('/privacy', {
  title: 'Privacy Policy',
  description:
    'The JEFES Utah LLC privacy policy — how we collect, use, and protect your information.',
})

const sections: LegalSection[] = [
  {
    heading: 'Information we collect',
    paragraphs: [
      'We collect only the information needed to provide and improve our products. This may include account details you provide, limited usage data, and information required for a specific feature to function.',
      'We do not sell your personal information to third parties.',
    ],
  },
  {
    heading: 'How we use information',
    paragraphs: [
      'Information is used to operate our services, protect users from abuse and security threats, communicate important updates, and improve product quality.',
    ],
  },
  {
    heading: 'Data retention',
    paragraphs: [
      'We keep personal data only for as long as it is necessary for the purpose it was collected, after which it is deleted or anonymized.',
    ],
  },
  {
    heading: 'Your rights',
    paragraphs: [
      'You may request access to, correction of, or deletion of your personal data. To exercise these rights, contact us using the details on our contact page.',
    ],
  },
  {
    heading: 'Contact',
    paragraphs: [
      'For any privacy questions or requests, email privacy@jefesutah.com.',
    ],
  },
]

export default function PrivacyPage() {
  return (
    <LegalTextBlock
      title="Privacy Policy"
      lastUpdated="January 2026"
      intro="This Privacy Policy describes how JEFES Utah LLC collects, uses, and safeguards information when you use our products and services."
      sections={sections}
    />
  )
}
