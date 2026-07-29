'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { cn } from '@/lib/utils'

function LogoutButton() {
  const router = useRouter()
  async function logout() {
    await fetch('/api/admin/logout', { method: 'POST' })
    router.push('/admin-login')
  }
  return (
    <button onClick={logout} className="text-xs text-red-400 hover:text-red-600 transition-colors w-full text-left">
      Chiqish
    </button>
  )
}

const navItems = [
  { href: '/admin', label: 'Dashboard', icon: '📊', exact: true },
  { href: '/admin/institutlar', label: 'Institutlar', icon: '🏦' },
  { href: '/admin/mahsulotlar', label: 'Mahsulotlar', icon: '📋' },
  { href: '/admin/instrumentlar', label: 'Instrumentlar', icon: '📖' },
  { href: '/admin/maqolalar', label: 'Maqolalar', icon: '📰' },
  { href: '/admin/leadlar', label: 'Leadlar', icon: '📩' },
  { href: '/admin/murojaatlar', label: 'Murojaatlar', icon: '✉️' },
  { href: '/admin/agent', label: 'AI Agent', icon: '🤖' },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Sidebar */}
      <aside className="w-56 shrink-0 border-r border-slate-200 bg-white flex flex-col">
        <div className="h-14 flex items-center px-4 border-b border-slate-100">
          <Link href="/" className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-md bg-emerald-600 flex items-center justify-center text-white font-bold text-xs">
              IO
            </div>
            <span className="text-sm font-semibold text-slate-700">Admin Panel</span>
          </Link>
        </div>
        <nav className="flex-1 py-4 px-2 space-y-0.5">
          {navItems.map((item) => {
            const active = item.exact ? pathname === item.href : pathname.startsWith(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium transition-colors',
                  active
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-800'
                )}
              >
                <span className="text-base leading-none">{item.icon}</span>
                {item.label}
              </Link>
            )
          })}
        </nav>
        <div className="p-3 border-t border-slate-100 space-y-2">
          <Link href="/" className="block text-xs text-slate-400 hover:text-emerald-600 transition-colors">
            ← Saytga qaytish
          </Link>
          <LogoutButton />
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-h-screen">
        <header className="h-14 border-b border-slate-200 bg-white flex items-center px-6 gap-3">
          <h1 className="text-sm font-semibold text-slate-700">islomoliya.uz</h1>
          <span className="text-slate-300">|</span>
          <span className="text-xs text-slate-400">Boshqaruv paneli</span>
        </header>
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  )
}
