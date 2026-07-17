import type { Metadata } from 'next'
import { Lora, Poppins } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import PaddleLoader from '@/components/layout/PaddleLoader'
import JsonLd from '@/components/layout/JsonLd'

const lora = Lora({
  variable: '--font-serif',
  subsets: ['latin'],
})

const poppins = Poppins({
  variable: '--font-sans',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: 'Digital Harvest Co. — Thoughtfully Crafted Digital Products',
  description: 'Planners, logs, and systems designed for students, nonprofits, and chronic illness management.',
  icons: {
    icon: '/logo-icon.svg',
  },
}

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Digital Harvest Co.',
  url: 'https://digital-harvest-co.vercel.app',
  description: 'Thoughtfully crafted digital products — planners, trackers, templates, and systems for students, nonprofits, and chronic illness management.',
  sameAs: [],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${lora.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <JsonLd data={organizationSchema} />
        <PaddleLoader />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
