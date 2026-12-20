import './studio.css'
import Companion from '@/components/Companion'
import Skyline from '@/components/Skyline'
import type { Metadata } from 'next'
import { Playfair_Display, Inter, Poppins } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import './globals.css'

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-playfair',
  weight: ['400', '500', '600', '700', '800']
});

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
});

const poppins = Poppins({ 
  subsets: ["latin"],
  variable: '--font-poppins',
  weight: ['400', '500', '600', '700']
});

export const metadata: Metadata = {
  metadataBase: new URL('https://nikhilrohidekar.vercel.app'),
  title: 'Nikhil K Rohidekar | Engineer 1 at Archer',
  description: 'DevOps and SaaS operations at Archer, AWS infrastructure automation, incident response and applied AI research.',
  openGraph: {
    title: 'Nikhil K Rohidekar | Engineer 1 at Archer',
    description: 'DevOps and SaaS operations at Archer, AWS infrastructure automation, incident response and applied AI research.',
    url: 'https://nikhilrohidekar.vercel.app',
    siteName: 'Nikhil K Rohidekar Portfolio',
    images: [
      {
        url: '/nikhilpic.jpg',
        width: 800,
        height: 533,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nikhil K Rohidekar | Engineer 1 at Archer',
    description: 'DevOps and SaaS operations at Archer, AWS infrastructure automation, incident response and applied AI research.',
    images: ['/nikhilpic.jpg'],
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
    ],
    apple: '/apple-icon.png',
  },
};

import { PortfolioTheme } from '@/components/PortfolioTheme'

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${playfair.variable} ${inter.variable} ${poppins.variable}`}>
      <body className="font-inter antialiased">
        <PortfolioTheme>
        <Navbar />
        {children}
        <Skyline />
        <Footer />
        <Companion />
        </PortfolioTheme>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
