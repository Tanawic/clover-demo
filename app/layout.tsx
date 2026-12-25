import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })
const title = 'Clover: Covered Calls in One Token (Prototype)'
const description = 'Course-project prototype: a covered call on a tokenized stock, wrapped into one token that earns yield. Simulated data.'
const image = 'https://tanawic.github.io/clover-demo/og.png'

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: 'website', url: 'https://tanawic.github.io/clover-demo/', images: [{ url: image, width: 1200, height: 627 }] },
  twitter: { card: 'summary_large_image', title, description, images: [image] },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
