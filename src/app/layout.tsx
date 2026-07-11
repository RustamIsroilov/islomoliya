import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import { ScriptProvider } from '@/lib/script-context'
import './globals.css'

const geist = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'islomoliya.uz — O\'zbekistondagi islomiy moliya agregatori',
  description: 'Murabaha, Ijarah, Mudarabah mahsulotlarini solishtiring. 100% shariatga mos, riba yo\'q.',
  keywords: ['islom moliyasi', 'murabaha', 'ijarah', 'halol kredit', 'islomiy bank', 'o\'zbekiston'],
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
