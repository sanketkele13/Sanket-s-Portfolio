import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  title: 'Sanket Kele — Software Developer & Computer Engineering Student',
  description: 'Sanket Kele builds thoughtful software, data-driven tools, and accessible digital experiences.',
  openGraph: {
    title: 'Sanket Kele — Software Developer',
    description: 'Computer engineering, full-stack development, and product-minded interface design.',
    type: 'website',
    url: 'https://sanketkele13.github.io/Sanket-s-Portfolio/',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#161815',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className="bg-background"><body className={`${geist.variable} ${geistMono.variable} antialiased`}>{children}</body></html>
}
