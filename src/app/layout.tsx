import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import { ScriptProvider } from '@/lib/script-context'
import './globals.css'

const geist = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })

const TITLE = 'islomoliya.uz — O\'zbekistondagi islomiy moliya agregatori'
const DESCRIPTION = 'Murabaha, Ijarah, Mudarabah mahsulotlarini solishtiring. 100% shariatga mos, riba yo\'q.'

export const metadata: Metadata = {
  metadataBase: new URL('https://islomoliya.uz'),
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['islom moliyasi', 'murabaha', 'ijarah', 'halol kredit', 'islomiy bank', 'o\'zbekiston'],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://islomoliya.uz',
    siteName: 'islomoliya.uz',
    locale: 'uz_UZ',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz" className={`${geist.variable} h-full antialiased`}>
      <body className="min-h-full bg-white text-slate-900">
        <ScriptProvider>{children}</ScriptProvider>
      </body>
    </html>
  )
}
