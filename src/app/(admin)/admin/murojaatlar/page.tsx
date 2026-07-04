'use client'

import { useEffect, useState } from 'react'
import DataTable from '@/components/admin/DataTable'
import type { Column } from '@/components/admin/DataTable'
import { cn } from '@/lib/utils'
import type { ContactMessage, B2BLead } from '@/lib/types'

const contactColumns: Column<ContactMessage>[] = [
  { key: 'name', label: 'Ism' },
  { key: 'email', label: 'Email' },
  { key: 'message', label: 'Xabar', render: r => <span className="line-clamp-2 max-w-md block">{r.message}</span> },
  { key: 'created_at', label: 'Sana', render: r => new Date(r.created_at).toLocaleString('uz') },
]

const b2bColumns: Column<B2BLead>[] = [
  { key: 'company_name', label: 'Kompaniya' },
  { key: 'email', label: 'Email' },
  { key: 'phone', label: 'Telefon', render: r => r.phone ?? '—' },
  { key: 'org_type', label: 'Turi' },
  { key: 'plan', label: 'Tarif', render: r => r.plan ?? '—' },
  { key: 'created_at', label: 'Sana', render: r => new Date(r.created_at).toLocaleString('uz') },
]

export default function AdminMurojaatlarPage() {
  const [tab, setTab] = useState<'aloqa' | 'b2b'>('aloqa')
  const [contactData, setContactData] = useState<ContactMessage[]>([])
  const [b2bData, setB2bData] = useState<B2BLead[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    Promise.all([
      fetch('/api/admin/contact-messages').then(r => r.json()),
      fetch('/api/admin/b2b-leads').then(r => r.json()),
    ]).then(([contact, b2b]) => {
      setContactData(contact.data ?? [])
      setB2bData(b2b.data ?? [])
      setLoading(false)
    })
  }, [])

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-xl font-bold text-slate-900">Murojaatlar</h1>
      </div>

      <div className="flex gap-1 mb-5 border-b border-slate-200">
        {[
          ['aloqa', `Aloqa xabarlari (${contactData.length})`],
          ['b2b', `B2B so'rovlar (${b2bData.length})`],
        ].map(([v, label]) => (
          <button
            key={v}
            onClick={() => setTab(v as 'aloqa' | 'b2b')}
            className={cn(
              'px-4 py-2 text-sm font-medium border-b-2 -mb-px transition-colors',
              tab === v ? 'border-emerald-600 text-emerald-700' : 'border-transparent text-slate-500 hover:text-slate-700'
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="text-slate-400 text-sm">Yuklanmoqda...</p>
      ) : tab === 'aloqa' ? (
        <DataTable columns={contactColumns} data={contactData} />
      ) : (
        <DataTable columns={b2bColumns} data={b2bData} />
      )}
    </div>
  )
}
