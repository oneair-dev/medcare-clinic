import type { Metadata } from 'next'
import { Inter, Merriweather } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const merriweather = Merriweather({
  weight: ['300', '400', '700', '900'],
  subsets: ['latin'],
  variable: '--font-merriweather',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'MedCare Clinic — Professional Healthcare',
    template: '%s | MedCare Clinic',
  },
  description:
    'Expert medical care for you and your family. Specialized services in cardiology, pediatrics, dermatology, orthopedics, and more.',
  keywords: ['medical clinic', 'doctor', 'healthcare', 'cardiology', 'pediatrics'],
  openGraph: {
    title: 'MedCare Clinic — Professional Healthcare',
    description: 'Expert medical care with compassion and excellence.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${merriweather.variable}`}>
      <body className="font-inter bg-white text-gray-900 antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
