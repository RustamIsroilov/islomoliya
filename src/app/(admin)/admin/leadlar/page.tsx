'use client'

import { useEffect, useState } from 'react'
import DataTable from '@/components/admin/DataTable'
import type { Column } from '@/components/admin/DataTable'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import type { Lead, LeadStatus } from '@/lib/types'

const STATUS_COLORS: Record<LeadStatus, string> = {
  new: 'bg-blue-100 text-blue-700',
  sent: 'bg-yellow-100 text-yellow-700',
  converted: 'bg-green-100 text-green-700',
  rejected: 'bg-red-100 text-red-700',
}
const STATUS_LABELS: Record<LeadStatus, string> = {
  new: 'Yangi', sent: 'Yuborildi', converted: 'Muvaffaqiyatli', rejected: 'Rad etildi',
}

function fmt(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(0)} mln`
  return n.toLocaleString('uz')
}

export default function AdminLeadlarPage() {
  const [data, setData] = useState<Lead[]>([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState<Lead | null>(null)
  const [newStatus, setNewStatus] = useState<LeadStatus>('new')
  const [saving, setSaving] = useState(false)
  const [filter, setFilter] = useState<LeadStatus | 'all'>('all')

  async function load() {
    const res = await fetch('/api/admin/leads-list')
    const json = await res.json()
    setData(json.data ?? [])
    setLoading(false)
  }

  useEffect(() => {
    fetch('/api/admin/leads-list').then(r => r.json()).then(json => {
      setData(json.data ?? [])
      setLoading(false)
    })
  }, [])

  function openLead(row: Lead) { setSelected(row); setNewStatus(row.status) }

  async function updateStatus() {
    if (!selected) return
    setSaving(true)
    await fetch(`/api/admin/leads/${selected.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus }),
    })
    setSaving(false)
    setSelected(null)
    load()
  }

  const filtered = filter === 'all' ? data : data.filter(d => d.status === filter)

  const columns: Column<Lead>[] = [
    { key: 'full_name', label: 'Ism' },
    { key: 'phone', label: 'Telefon' },
    { key: 'client_type', label: 'Tur', render: r => r.client_type === 'yuridik' ? '🏢 Yuridik' : '👤 Jismoniy' },
    { key: 'amount_requested', label: 'Summa', render: r => r.amount_requested ? fmt(r.amount_requested) : '—' },
    { key: 'status', label: 'Holati', render: r => (
      <Badge className={STATUS_COLORS[r.status]}>{STATUS_LABELS[r.status]}</Badge>
    ) },
    { key: 'created_at', label: 'Sana', render: r => new Date(r.created_at).toLocaleDateString('uz') },
  ]

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-xl font-bold text-slate-900">Leadlar</h1>
        <div className="flex items-center gap-3">
          <span className="text-sm text-slate-400">Jami: {data.length}</span>
          <Select value={filter} onValueChange={v => setFilter(v as LeadStatus | 'all')}>
            <SelectTrigger className="w-36">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Barchasi</SelectItem>
              {(Object.keys(STATUS_LABELS) as LeadStatus[]).map(s => (
                <SelectItem key={s} value={s}>{STATUS_LABELS[s]}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-3 mb-5">
        {(Object.keys(STATUS_LABELS) as LeadStatus[]).map(s => (
          <button key={s} onClick={() => setFilter(f => f === s ? 'all' : s)}
            className={`rounded-lg p-3 text-left border transition-all ${filter === s ? 'border-emerald-400 bg-emerald-50' : 'border-slate-100 bg-white hover:border-slate-200'}`}>
            <div className="text-xl font-bold text-slate-800">{data.filter(d => d.status === s).length}</div>
            <div className="text-xs text-slate-500 mt-0.5">{STATUS_LABELS[s]}</div>
          </button>
        ))}
      </div>

      {loading ? <p className="text-slate-400 text-sm">Yuklanmoqda...</p>
        : <DataTable columns={columns} data={filtered} onEdit={openLead} />}

      {/* Lead detail drawer */}
      {selected && (
        <div className="fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/40" onClick={() => setSelected(null)} />
          <div className="relative ml-auto w-full max-w-sm bg-white h-full shadow-xl flex flex-col">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
              <h2 className="font-semibold text-slate-800">Lead tafsiloti</h2>
              <button onClick={() => setSelected(null)} className="text-slate-400 hover:text-slate-600 text-xl">×</button>
            </div>
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              <div className="space-y-2 text-sm">
                {[
                  ['Ism', selected.full_name],
                  ['Telefon', selected.phone],
                  ['Email', selected.email ?? '—'],
                  ['Mijoz turi', selected.client_type],
                  ['Kompaniya', selected.company_name ?? '—'],
                  ['INN', selected.inn ?? '—'],
                  ['Summa', selected.amount_requested ? fmt(selected.amount_requested) + ' so\'m' : '—'],
                  ['Manba', selected.utm_source ?? '—'],
                  ['Sana', new Date(selected.created_at).toLocaleString('uz')],
                ].map(([label, val]) => (
                  <div key={label} className="flex justify-between py-1.5 border-b border-slate-50">
                    <span className="text-slate-400">{label}</span>
                    <span className="font-medium text-slate-700">{val}</span>
                  </div>
                ))}
              </div>
              <div>
                <label className="text-xs font-medium text-slate-600 mb-1.5 block">Holati o&apos;zgartirish</label>
                <Select value={newStatus} onValueChange={v => setNewStatus(v as LeadStatus)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {(Object.keys(STATUS_LABELS) as LeadStatus[]).map(s => (
                      <SelectItem key={s} value={s}>{STATUS_LABELS[s]}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="px-5 py-4 border-t border-slate-100 flex gap-2">
              <button onClick={updateStatus} disabled={saving}
                className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium py-2 rounded-lg disabled:opacity-50">
                {saving ? 'Saqlanmoqda...' : 'Holat saqlash'}
              </button>
              <button onClick={() => setSelected(null)}
                className="px-4 py-2 text-sm border border-slate-200 rounded-lg hover:bg-slate-50">
                Yopish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
