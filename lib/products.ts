import { Mail, MapPin, Sparkles, type LucideIcon } from 'lucide-react'

export interface Product {
  id: string
  name: string
  codename: string
  tagline: string
  description: string
  features: string[]
  icon: LucideIcon
  status: 'Available' | 'In development' | 'Concept'
  accent: 'blue' | 'green' | 'amber'
}

export const products: Product[] = [
  {
    id: 'mailguard',
    name: 'MailguardAI-247',
    codename: 'mailguard.ai/247',
    tagline: 'Round-the-clock inbox protection',
    description:
      'An AI-powered layer that watches your inbox for phishing, impersonation, and malicious attachments — quietly filtering threats before they reach you, 24 hours a day.',
    features: [
      'Real-time phishing and impersonation detection',
      'Attachment and link sandboxing',
      'Plain-language threat explanations',
      'Privacy-first analysis — content is never sold',
    ],
    icon: Mail,
    status: 'Available',
    accent: 'blue',
  },
  {
    id: 'pinme',
    name: 'PinMe365',
    codename: 'pinme.365',
    tagline: 'Location safety for the people you love',
    description:
      'A location safety companion that helps families and teams stay connected with consented, transparent sharing — check-ins, safe zones, and alerts without the creep factor.',
    features: [
      'Consent-based, revocable location sharing',
      'Safe-zone arrival and departure alerts',
      'One-tap check-ins and SOS',
      'Minimal retention — you control your history',
    ],
    icon: MapPin,
    status: 'In development',
    accent: 'green',
  },
  {
    id: 'future',
    name: 'Future Projects',
    codename: 'jefes/next',
    tagline: 'Trustworthy tools in the works',
    description:
      'We are always exploring new ways to make everyday technology safer. Upcoming work focuses on identity protection, secure family tooling, and privacy-respecting automation.',
    features: [
      'Identity and credential protection',
      'Secure tooling for families and small teams',
      'Privacy-respecting automation',
      'Built on the same security-first foundation',
    ],
    icon: Sparkles,
    status: 'Concept',
    accent: 'amber',
  },
]
