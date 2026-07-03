'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Button } from '@/components/ui/button'

const nav = [
  { href: '/mahsulotlar', label_uz: 'Mahsulotlar', label_ru: 'Продукты' },
  { href: '/instrumentlar', label_uz: 'Instrumentlar', label_ru: 'Инструменты' },
  { href: '/solishtirish', label_uz: 'Solishtirish', label_ru: 'Сравнение' },
  { href: '/kalkulator', label_uz: 'Kalkulator', label_ru: 'Калькулятор' },
  { href: '/maqolalar', label_uz: 'Maqolalar', label_ru: 'Статьи' },
]

export default function Header() {
  const [lang, setLang] = useState<'uz' | 'ru'>('uz')
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-emerald-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white font-bold text-sm">
            IO
          </div>
          <span className="font-bold text-emerald-700 text-lg tracking-tight">
            islomoliya<span className="text-slate-400 font-normal">.uz</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors"
            >
              {lang === 'uz' ? item.label_uz : item.label_ru}
            </Link>
          ))}
        </nav>

        {/* Right controls */}
        <div className="flex items-center gap-3">
          {/* Lang toggle */}
          <button
            onClick={() => setLang(lang === 'uz' ? 'ru' : 'uz')}
            className="text-xs font-semibold text-slate-500 hover:text-emerald-600 border border-slate-200 rounded px-2 py-1 transition-colors"
          >
            {lang === 'uz' ? 'RU' : 'UZ'}
          </button>
          <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700 text-white hidden sm:flex">
            {lang === 'uz' ? 'Ariza berish' : 'Подать заявку'}
          </Button>
          {/* Mobile burger */}
          <button
            className="md:hidden p-2 text-slate-600"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className="sr-only">Menyu</span>
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-emerald-50 bg-white px-4 py-3 flex flex-col gap-3">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-700 hover:text-emerald-600"
              onClick={() => setMenuOpen(false)}
            >
              {lang === 'uz' ? item.label_uz : item.label_ru}
            </Link>
          ))}
          <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700 text-white w-fit">
            {lang === 'uz' ? 'Ariza berish' : 'Подать заявку'}
          </Button>
        </div>
      )}
    </header>
  )
}
