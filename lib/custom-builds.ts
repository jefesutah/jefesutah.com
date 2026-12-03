import { AppWindow, Blocks, Globe, type LucideIcon } from 'lucide-react'

export const customBuildMailto =
  'mailto:hello@jefesutah.com?subject=Custom%20build'

export interface CustomFormat {
  title: string
  body: string
  icon: LucideIcon
}

export const customFormats: CustomFormat[] = [
  {
    title: 'Progressive web apps',
    body: 'Software people install from the browser and open from a home screen, when an app store is the wrong door.',
    icon: AppWindow,
  },
  {
    title: 'Websites and web apps',
    body: 'A public site, an internal tool, a portal, or a dashboard. The shape follows the job you describe.',
    icon: Globe,
  },
  {
    title: 'Another kind of build',
    body: 'Name the form if it is not on this list. PWA and web are common starts. They are not a limit.',
    icon: Blocks,
  },
]

export const customSteps = [
  {
    title: 'Describe the outcome',
    body: 'Who it is for, what they need to do, and any form you already have in mind.',
  },
  {
    title: 'Hear if the LLC will take it',
    body: 'You get a direct answer. A fit gets a conversation about scope. A mismatch gets a no.',
  },
  {
    title: 'Agree, then build',
    body: 'Scope, timing, and price are settled before the work starts. The result is yours, and it stays separate from the LLC’s other projects.',
  },
]
