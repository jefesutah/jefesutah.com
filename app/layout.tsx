import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Fraunces, Inter, JetBrains_Mono } from 'next/font/google'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  style: ['normal', 'italic'],
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'JEFES Utah LLC — MailguardAI-247, MissionConnect, and ReFrame',
    template: '%s — JEFES Utah LLC',
  },
  description:
    'JEFES Utah LLC develops MailguardAI-247, MissionConnect, and ReFrame as independent projects, and takes custom builds such as progressive web apps and websites.',
  keywords: [
    'JEFES Utah',
    'MailguardAI-247',
    'MissionConnect',
    'ReFrame',
    'doreframe',
    'email security',
    'missionary journal',
    'real-world campaigns',
    'custom software',
    'progressive web app',
  ],
  openGraph: {
    title: 'JEFES Utah LLC',
    description:
      'JEFES Utah LLC develops MailguardAI-247, MissionConnect, and ReFrame as independent projects.',
    url: 'https://jefesutah.com',
    siteName: 'JEFES Utah LLC',
    locale: 'en_US',
    type: 'website',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#17202b',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`light ${inter.variable} ${fraunces.variable} ${jetbrainsMono.variable} bg-background`}
    >
      <body className="min-h-screen font-sans antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
