'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface Stats { institutions: number; products: number; leads: number; new_leads: number; articles: number }

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null)

  useEffect(() => {
    Promise.all([
      fetch('/api/admin/institutions').then(r => r.json()),
      fetch('/api/admin/products').then(r => r.json()),
      fetch('/api/admin/leads-list').then(r => r.json()),
      fetch('/api/admin/articles').then(r => r.json()),
    ]).then(([inst, prod, leads, articles]) => {
      const leadsData = leads.data ?? []
      setStats({
        institutions: inst.data?.length ?? 0,
        products: prod.data?.length ?? 0,
        leads: leadsData.length,
        new_leads: leadsData.filter((l: { status: string }) => l.status === 'new').length,
        articles: articles.data?.length ?? 0,
      })
    })
  }, [])

  const tiles = [
    { href: '/admin/institutlar', label: 'Institutlar', icon: '🏦', count: stats?.institutions, desc: 'Bank va MFOlar', color: 'emerald' },
    { href: '/admin/mahsulotlar', label: 'Mahsulotlar', icon: '📋', count: stats?.products, desc: 'Islomiy mahsulotlar', color: 'teal' },
    { href: '/admin/leadlar', label: 'Leadlar', icon: '📩', count: stats?.leads, desc: `${stats?.new_leads ?? 0} ta yangi`, color: 'blue' },
    { href: '/admin/maqolalar', label: 'Maqolalar', icon: '📰', count: stats?.articles, desc: 'Chop etilgan maqolalar', color: 'amber' },
  ]

  const colors: Record<string, string> = {
    emerald: 'bg-emerald-50 border-emerald-100 text-emerald-700',
    teal: 'bg-teal-50 border-teal-100 text-teal-700',
    blue: 'bg-blue-50 border-blue-100 text-blue-700',
    amber: 'bg-amber-50 border-amber-100 text-amber-700',
  }

  return (
    <div>
      <h1 className="text-xl font-bold text-slate-900 mb-6">Xush kelibsiz 👋</h1>

      {/* Stat cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {tiles.map(t => (
          <Link key={t.href} href={t.href}>
            <Card className={`hover:shadow-md transition-all cursor-pointer border ${colors[t.color]}`}>
              <CardHeader className="pb-2 flex-row items-center justify-between">
                <CardTitle className="text-sm font-medium">{t.label}</CardTitle>
                <span className="text-xl">{t.icon}</span>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-slate-900 mb-0.5">
                  {stats ? t.count : <span className="text-slate-300">—</span>}
                </div>
                <p className="text-xs text-slate-500">{t.desc}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Quick links */}
      <div className="grid sm:grid-cols-2 gap-4">
        <Card className="border-slate-100">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-700">Tezkor harakatlar</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {[
              { href: '/admin/institutlar', label: '+ Yangi institut qo\'shish' },
              { href: '/admin/mahsulotlar', label: '+ Yangi mahsulot qo\'shish' },
              { href: '/admin/maqolalar', label: '+ Yangi maqola qo\'shish' },
              { href: '/admin/instrumentlar', label: '📖 Instrumentlar tavsifini tahrirlash' },
              { href: '/admin/leadlar', label: '📩 Yangi leadlarni ko\'rish' },
            ].map(a => (
              <Link key={a.href} href={a.href}
                className="block text-sm text-emerald-600 hover:underline py-0.5">
                {a.label}
              </Link>
            ))}
          </CardContent>
        </Card>

        <Card className="border-slate-100">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-700">Sayt havolalari</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {[
              { href: '/', label: '🏠 Bosh sahifa' },
              { href: '/mahsulotlar', label: '📋 Mahsulotlar' },
              { href: '/solishtirish', label: '⚖️ Solishtirish' },
              { href: '/kalkulator', label: '🧮 Kalkulator' },
            ].map(a => (
              <Link key={a.href} href={a.href} target="_blank"
                className="block text-sm text-slate-500 hover:text-emerald-600 py-0.5">
                {a.label} ↗
              </Link>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
