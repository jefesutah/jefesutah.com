import { BookHeart, Mail, Route, type LucideIcon } from 'lucide-react'

export interface ProductStep {
  title: string
  body: string
}

export interface ProductLink {
  label: string
  href: string
}

export interface ProductPartnership {
  id: string
  eyebrow: string
  title: string
  description: string
  features: ProductStep[]
  editions: ProductStep[]
  note: string
  primaryLink: ProductLink
  links: ProductLink[]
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
  links: ProductLink[]
  partnership?: ProductPartnership
  icon: LucideIcon
  accent: 'blue' | 'green' | 'amber'
}

export const products: Product[] = [
  {
    id: 'mailguard',
    name: 'MailguardAI-247',
    domain: 'mailguardai247.com',
    href: 'https://mailguardai247.com',
    kicker: 'AI email security & phishing protection',
    tagline: 'Email Threat Detection & Response — in your mailbox.',
    description:
      'MailguardAI-247 brings live ETDR to Gmail and Microsoft 365 across three risk planes: Message, Account, and Fraud. Mailbox stamps let you Allow / Trust or Block where you already work, and optional quarterly phishing drills train you to respond.',
    audience:
      'For individuals, families, and small businesses on Gmail or Microsoft 365, and for MSPs that manage customer mailboxes.',
    summary:
      'Free scans the last 7 days. Core $3, Pro $5, and Elite $8 per month, each with a 7-day trial. TAC Security · ESOF verified & secured.',
    note: 'Free needs no card and scans the last 7 days. Core is $3/month for 1 mailbox, Pro $5 for up to 3, and Elite $8 for up to 5. Annual billing ($30 / $50 / $80) gives 2 months free. Paid plans include a 7-day free trial with no card required. Optional add-ons: High-Volume Protection ($3/month per pack) and Advisor Plus ($2/month). TAC Security · ESOF verified & secured. Confirm current plans on mailguardai247.com.',
    features: [
      'Message Risk: paid plans stamp each screened message Safe, Suspicious, or Dangerous, with a threat level, a fraud advisory, and Allow / Trust, Block, or Not safe? actions',
      'Account Risk: on Pro and Elite, Account Protection watches forwarding and rules, MFA posture, and sign-in alerts. You review findings, and settings are never changed automatically. Data Guard adds Outbound Data Risk on sent mail',
      'Fraud Risk: Elite holds Elevated and Critical wire, gift-card, and BEC-style fraud as Dangerous before it reaches the inbox',
      'Mailguard Companion explains risk inside Gmail and Outlook on paid plans. Pro and Elite add Mailguard Advisor, and a Trusted Helper can coach from summaries without remote control of the inbox',
    ],
    steps: [
      {
        title: 'Start free',
        body: 'Create an account without a card, connect one Gmail or Microsoft 365 mailbox, and see live Message Risk on recent mail.',
      },
      {
        title: 'See live ETDR status',
        body: 'Hero in the Trust Center shows Message, Account, and Fraud risk. In the mailbox, act with Allow / Trust or Block on the stamp. Monitor is an optional exception queue.',
      },
      {
        title: 'Upgrade when ready',
        body: 'Core adds full inbox screening and Companion. Pro adds Account Protection and Advisor. Elite adds Fraud Risk. Opt in to quarterly phishing drills to practice your response.',
      },
    ],
    links: [{ label: 'Try free', href: 'https://mailguardai247.com/login' }],
    partnership: {
      id: 'mailguard-msp',
      eyebrow: 'MailguardAI-247 MSP Partner Program',
      title: 'Managed email security with a partner command center.',
      description:
        'MSPs resell mailbox-first ETDR across Microsoft 365, Google Workspace, and IMAP mailboxes, including Yahoo and other app-password hosts. Your team runs mixed customer estates from one Partner Portal, while customers keep their mailbox stamps and Trust Center. It complements Microsoft Defender and Google’s filters, with no MX change required.',
      features: [
        {
          title: 'Onboard customers',
          body: 'Invite technicians and customer organizations, assign techs, and bulk onboard Microsoft 365 and Google mailboxes.',
        },
        {
          title: 'Review the queue',
          body: 'Technicians claim or assign Suspicious and held mail, leave notes, and follow up on user-reported incidents.',
        },
        {
          title: 'Respond to phishing',
          body: 'Investigate a pattern across many mailboxes as one campaign, and preview soft remediation before applying it.',
        },
        {
          title: 'Report at QBRs',
          body: 'Export seat counts, licensing, and QBR-ready reports for your PSA, with an audit trail of what happened.',
        },
      ],
      editions: [
        {
          title: 'Essentials',
          body: 'Message Risk, Monitor, and Trust Registry basics.',
        },
        {
          title: 'Protect',
          body: 'Advanced BEC patterns, Account Protection, and investigation.',
        },
        {
          title: 'Protect+Response',
          body: 'Campaigns, technician workflow, and soft remediation.',
        },
      ],
      note: 'Partners invoice their own customers. MailguardAI sets up partner access, and available features depend on the edition and what is enabled for each partner.',
      primaryLink: {
        label: 'Explore MSP partnership',
        href: 'https://mailguardai247.com/msp',
      },
      links: [
        {
          label: 'Ask about partnering',
          href: 'mailto:hello@jefesutah.com?subject=MailguardAI-247%20MSP%20partnership',
        },
        {
          label: 'Onboarding tour',
          href: 'https://mailguardai247.com/msp/onboarding',
        },
        {
          label: 'Partner sign-in',
          href: 'https://mailguardai247.com/login?returnTo=/partner',
        },
      ],
    },
    icon: Mail,
    accent: 'blue',
  },
  {
    id: 'missionconnect',
    name: 'MissionConnect',
    domain: 'missionconnect.app',
    href: 'https://www.missionconnect.app',
    kicker: 'Missionary journal & family follower feed',
    tagline: 'Share your mission. Family follows with you.',
    description:
      'MissionConnect gives missionaries one place for posts, a private journal, photos, and a service map. They post once instead of forwarding the same email a dozen ways. Family and friends request to follow, and the missionary approves each person.',
    audience:
      'For LDS and Christian missionaries, senior couples, service and humanitarian missionaries, and loved ones at home.',
    summary: 'Free for missionaries while serving. $5 one-time to follow.',
    note: 'Missionaries use MissionConnect free while serving. Followers pay $5 one-time per missionary after approval, or $25 one-time for a family plan with up to 5 logins (first missionary included, +$5 for each additional). Optional add-ons include Live Comms video, AI helpers, Mission Book sections, and archive support. Available in English, Spanish, and Portuguese. Confirm current pricing on missionconnect.app.',
    features: [
      'Post updates, testimonies, photos, and voice notes once, and everyone the missionary approved sees them',
      'A private journal for what is between the missionary and God. Entries stay private unless promoted to a post, and contacts stay with the missionary',
      'Approved followers get the feed, the photo library, and a service map of areas, transfers, and companions, and can leave encouragement',
      'Senior and service couples can share one profile. Optional Live Comms adds private chat and video with people the missionary approves',
    ],
    steps: [
      {
        title: 'Share as you serve',
        body: 'Missionaries post a moment, a photo, or a reflection, even on a hard day. The record builds as they live it.',
      },
      {
        title: 'Loved ones follow along',
        body: 'Family and friends find their missionary by name, QR code, or link and request to follow. Once approved, they can follow along and leave a note of love.',
      },
      {
        title: 'Keep it as a family treasure',
        body: 'Posts, photos, and the map gather into one lasting record. After the mission, missionaries can download a Mission Book PDF to print. The posts section is always free.',
      },
    ],
    links: [
      { label: 'Why MissionConnect exists', href: 'https://www.missionconnect.app/purpose' },
    ],
    icon: BookHeart,
    accent: 'amber',
  },
  {
    id: 'reframe',
    name: 'ReFrame',
    domain: 'doreframe.com',
    href: 'https://www.doreframe.com',
    kicker: 'Real-world engagement, designed with purpose',
    tagline: 'Turn Engagement Into Opportunity.',
    description:
      'ReFrame helps businesses and organizations create photo-based Campaigns that guide Spotters through real-world locations toward a Destination Spot. Spotters complete verified challenges, unlock an earned Reward, and arrive where engagement can become a visit, redemption, sale, or lasting relationship.',
    audience:
      'For restaurants, retail, schools and campuses, museums, resorts, downtown districts, chambers, events, venues, stadiums, and corporate campuses.',
    summary: 'No app download and no login for Spotters. A 7-day Pilot Pass is $599.',
    note: 'The $599 Single-Event Pilot Pass covers one Campaign for 7 days (up to 500 verified completions) and credits in full toward any annual package within 30 days. Annual packages run from $1,200 to $6,500. Main Street BID, Education, Museum & Cultural, and Resort packages have no setup fee on self-serve launch. City / Chamber, Venue, Corporate Enterprise, and Stadium packages add a setup fee. Confirm current packages on doreframe.com.',
    features: [
      'Every Spot has a purpose. Partners choose each Spot and sequence the Route toward a Destination Spot',
      'Spotters join with a link or event code and play in the browser, with no app download and no login wall',
      'Ghost Lock helps verify that Spotters reached the location, and Ghost Shutter overlays the reference photo so they can match the shot',
      'Finishing unlocks an earned Reward, redeemed with a Store PIN. The Partner Console tracks active Campaigns, finishes, and redemptions',
    ],
    steps: [
      {
        title: 'Get Seen',
        body: 'Set a Campaign objective and capture four or more reference photos that put your business, destination, or offer inside an experience Spotters choose to complete.',
      },
      {
        title: 'Get Visited',
        body: 'Sequence the Spots into a Route. Spotters find each Spot and match the shot, moving toward your Destination Spot.',
      },
      {
        title: 'Create Opportunity',
        body: 'An earned Reward at the Destination Spot opens the door to a purchase, booking, trial, redemption, or future relationship.',
      },
    ],
    links: [{ label: 'Become a Partner', href: 'https://www.doreframe.com/partner/onboarding' }],
    icon: Route,
    accent: 'green',
  },
]
