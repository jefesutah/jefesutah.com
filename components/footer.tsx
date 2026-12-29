import Link from 'next/link'
import { Mail } from 'lucide-react'
import { Logo } from '@/components/logo'
import { Container } from '@/components/container'

const footerNav = [
  {
    heading: 'Company',
    links: [
      { href: '/about', label: 'About' },
      { href: '/products', label: 'Products' },
      { href: '/custom', label: 'Custom builds' },
      { href: '/contact', label: 'Contact' },
    ],
  },
  {
    heading: 'Products',
    links: [
      { href: 'https://mailguardai247.com', label: 'MailguardAI-247' },
      { href: 'https://mailguardai247.com/msp', label: 'MailguardAI-247 for MSPs' },
      { href: 'https://www.missionconnect.app', label: 'MissionConnect' },
      { href: 'https://www.doreframe.com', label: 'ReFrame' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { href: '/trust-safety', label: 'Trust & Safety' },
      { href: '/privacy', label: 'Privacy Policy' },
      { href: '/terms', label: 'Terms of Service' },
    ],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <Container className="py-14">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="flex flex-col gap-4">
            <Logo />
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              JEFES Utah LLC develops independent software, and it takes
              custom builds. MailguardAI-247, MissionConnect, and ReFrame
              stay separate projects.
            </p>
            <a
              href="mailto:hello@jefesutah.com"
              className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline"
            >
              <Mail className="size-4" />
              hello@jefesutah.com
            </a>
          </div>

          {footerNav.map((group) => (
            <div key={group.heading} className="flex flex-col gap-3">
              <h3 className="font-mono text-xs font-semibold tracking-[0.14em] text-foreground uppercase">
                {group.heading}
              </h3>
              <ul className="flex flex-col gap-2">
                {group.links.map((link) => (
                  <li key={link.href}>
                    {link.href.startsWith('http') ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} JEFES Utah LLC. All rights reserved.
          </p>
          <p className="font-mono text-xs tracking-tight text-muted-foreground">
            Salt Lake City, Utah, USA
          </p>
        </div>
      </Container>
    </footer>
  )
}
