'use client'

import { useEffect, useState } from 'react'
import DataTable from '@/components/admin/DataTable'
import type { Column } from '@/components/admin/DataTable'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import type { Instrument } from '@/lib/types'

export default function AdminInstrumentlarPage() {
  const [data, setData] = useState<Instrument[]>([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState<Instrument | null>(null)
  const [form, setForm] = useState({ name_uz: '', short_uz: '' })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch('/api/admin/instruments').then(r => r.json()).then(json => {
      setData(json.data ?? [])
      setLoading(false)
    })
  }, [])

  function openEdit(row: Instrument) {
    setEditing(row)
    setForm({ name_uz: row.name_uz, short_uz: row.short_uz })
    setError(null)
  }

  async function handleSave() {
    if (!editing) return
    setSaving(true)
    setError(null)
    const res = await fetch(`/api/admin/instruments/${editing.slug}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
    setSaving(false)
    if (!res.ok) {
      const json = await res.json().catch(() => null)
      setError(json?.error ?? 'Saqlashda xatolik yuz berdi')
      return
    }
    const { data: updated } = await res.json()
    setData(prev => prev.map(i => (i.slug === updated.slug ? updated : i)))
    setEditing(null)
  }

  const columns: Column<Instrument>[] = [
    { key: 'group_slug', label: 'Guruh' },
    { key: 'name_uz', label: 'Nomi' },
    { key: 'short_uz', label: 'Tavsif', render: r => <span className="line-clamp-2 max-w-md block">{r.short_uz}</span> },
  ]

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-xl font-bold text-slate-900">Instrumentlar</h1>
        <span className="text-sm text-slate-400">Jami: {data.length} (yangi qo&apos;shib/o&apos;chirib bo&apos;lmaydi, faqat matn tahrirlanadi)</span>
      </div>

      {loading ? <p className="text-slate-400 text-sm">Yuklanmoqda...</p>
        : <DataTable columns={columns} data={data} onEdit={openEdit} keyField="slug" />}

      {editing && (
        <div className="fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/40" onClick={() => setEditing(null)} />
          <div className="relative ml-auto w-full max-w-sm bg-white h-full shadow-xl flex flex-col">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
              <h2 className="font-semibold text-slate-800">{editing.slug} tahrirlash</h2>
              <button onClick={() => setEditing(null)} className="text-slate-400 hover:text-slate-600 text-xl">×</button>
            </div>
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              <div>
                <label className="text-xs font-medium text-slate-600 mb-1 block">Nomi (lotin)</label>
                <Input value={form.name_uz} onChange={e => setForm(f => ({ ...f, name_uz: e.target.value }))} />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-600 mb-1 block">Qisqa tavsif (lotin)</label>
                <textarea
                  value={form.short_uz}
                  onChange={e => setForm(f => ({ ...f, short_uz: e.target.value }))}
                  rows={4}
                  className="w-full text-sm border border-slate-200 rounded-md px-3 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <p className="text-xs text-slate-400">Kirill versiyasi saytda avtomatik hosil bo&apos;ladi — faqat lotin matnni yozing.</p>
              {error && <p className="text-sm text-red-500">{error}</p>}
            </div>
            <div className="px-5 py-4 border-t border-slate-100 flex gap-2">
              <Button onClick={handleSave} disabled={saving} className="flex-1 bg-emerald-600 hover:bg-emerald-700">
                {saving ? 'Saqlanmoqda...' : 'Saqlash'}
              </Button>
              <Button variant="outline" onClick={() => setEditing(null)}>Bekor</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
