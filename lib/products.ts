import { BookHeart, Mail, Route, type LucideIcon } from 'lucide-react'

export interface ProductStep {
  title: string
  body: string
}

export interface Product {
  id: string
  name: string
  domain: string
  href: string
  kicker: string
  tagline: string
  description: string
  audience: string
  summary: string
  note: string
  features: string[]
  steps: ProductStep[]
  icon: LucideIcon
  accent: 'blue' | 'green' | 'amber'
}

export const products: Product[] = [
  {
    id: 'mailguard',
    name: 'MailguardAI-247',
    domain: 'mailguardai247.com',
    href: 'https://mailguardai247.com',
    kicker: 'Email threat detection & response',
    tagline: 'Decide in the mailbox you already use.',
    description:
      'MailguardAI-247 screens Gmail and Microsoft 365 across three kinds of risk — the message, the account, and the money — then stamps the result where you read mail. You Allow, Trust, or Block on that stamp. It explains the risk. It does not take the decision away from you.',
    audience: 'For people and small teams on Gmail or Microsoft 365.',
    summary: 'Free to start on recent mail. Core $3, Pro $5, Elite $8 per month.',
    note: 'Free needs no card and covers recent mail. Paid plans screen the inbox and include a 7-day trial: Core $3/month, Pro $5, Elite $8, with about two months free on annual billing. Companion is included on paid plans. Confirm what is current on mailguardai247.com.',
    features: [
      'Every screened message is stamped Safe, Suspicious, or Dangerous, with a threat level and a fraud advisory',
      'On Pro and Elite, account protection watches forwarding rules, MFA posture, and sign-in signals. You review them; settings are never changed for you',
      'Elite holds elevated wire, gift-card, and business-email-compromise patterns before they sit in the inbox',
      'Paid plans include Companion inside Gmail and Outlook. Pro and Elite add Advisor, and a trusted helper can coach from summaries without control of the inbox',
    ],
    steps: [
      {
        title: 'Start free',
        body: 'Create an account without a card and connect one Gmail or Microsoft 365 mailbox.',
      },
      {
        title: 'Read the stamp',
        body: 'Hero shows live status. In the mailbox, Allow, Trust, or Block on the stamp. Monitor is optional.',
      },
      {
        title: 'Add the layers you need',
        body: 'Pro adds account protection and Advisor. Elite adds fraud holds for money-request mail. Optional drills let you practice the response.',
      },
    ],
    icon: Mail,
    accent: 'blue',
  },
  {
    id: 'missionconnect',
    name: 'MissionConnect',
    domain: 'missionconnect.app',
    href: 'https://www.missionconnect.app',
    kicker: 'A record of the work, and a way for home to labor with it',
    tagline: 'Come share. Come follow. Come remember.',
    description:
      'MissionConnect is a partnership across distance. The missionary records the work while it is still fresh — answers to prayer, people taught, areas, transfers, photos. Family and friends follow only after they are approved, so they can pray with a name and keep a story the next generation can read.',
    audience: 'For missionaries, and the family, friends, and congregations they approve.',
    summary: 'A private journal. A feed that exists only for people the missionary lets in.',
    note: 'The journal is private. Followers see an entry only when the missionary shares it as a post. Areas, photos, contacts, and milestones stay with the people who were invited to walk alongside the work.',
    features: [
      'A private spiritual journal. Nothing in it is visible to followers unless it is shared as a post',
      'Posts, photos, service areas, transfers, companions, and contacts — recorded before the details fade',
      'Family and friends request to follow. The missionary decides who walks with them',
      'A family record: specific prayer, celebrated milestones, and a witness that outlasts the service',
    ],
    steps: [
      {
        title: 'Record it while it is fresh',
        body: 'Journal the day, the people, and the places. Reflection turns a hard transfer into something you can see.',
      },
      {
        title: 'Share what home should carry',
        body: 'Posts, testimonies, and photos go to approved followers. The rest of the journal stays yours.',
      },
      {
        title: 'Let home labor with you',
        body: 'Parents, siblings, grandparents, and the ward pray for names and places — not a vague “the mission.”',
      },
    ],
    icon: BookHeart,
    accent: 'amber',
  },
  {
    id: 'reframe',
    name: 'ReFrame',
    domain: 'doreframe.com',
    href: 'https://www.doreframe.com',
    kicker: 'Real-world routes with a destination',
    tagline: 'Turn a walk into a visit.',
    description:
      'ReFrame is how a business, campus, venue, or district publishes a photo route with an ending. Spotters open a link, stand where the photo was taken, and finish at the destination you chose — a counter, a booth, a resource, a landmark — with an earned reward when they arrive.',
    audience:
      'For restaurants, retail, campuses, museums, events, downtowns, and venues that want arrival, not just an impression.',
    summary: 'No app and no visitor account. A 7-day pilot pass is $599.',
    note: 'The $599 pilot is one campaign for 7 days and credits in full toward an annual package within 30 days. Self-serve packages for main streets, campuses, museums, and resorts start at $1,200 with no setup fee. City, venue, campus-enterprise, and stadium packages are higher and may include setup. Current packages are on doreframe.com.',
    features: [
      'You choose the spots and sequence them toward a destination — a visit, a redemption, a tour, or a relationship',
      'Visitors play in the browser. No app install and no account. A link or event code is enough',
      'Proximity and a photo match — Ghost Lock and Ghost Shutter — make finishing from the couch much harder',
      'Completion unlocks a reward staff confirm with a store PIN. Finishes and redemptions are what you report',
    ],
    steps: [
      {
        title: 'Design the route',
        body: 'Capture four or more reference photos, order the spots, and decide the destination the route is for.',
      },
      {
        title: 'They match the shot',
        body: 'Spotters stand in the place and line up with the original photo. The route advances only when that interaction succeeds.',
      },
      {
        title: 'Arrival is the outcome',
        body: 'The last spot is your door, booth, or resource. The reward is a reason to come in, and the PIN is how you know they did.',
      },
    ],
    icon: Route,
    accent: 'green',
  },
]
