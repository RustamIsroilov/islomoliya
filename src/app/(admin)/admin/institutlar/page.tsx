'use client'

import { useEffect, useState } from 'react'
import DataTable from '@/components/admin/DataTable'
import type { Column } from '@/components/admin/DataTable'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import type { Institution, InstitutionType } from '@/lib/types'

const TYPE_OPTIONS: { value: InstitutionType; label: string }[] = [
  { value: 'bank', label: 'Bank' },
  { value: 'mfo', label: 'MFO' },
  { value: 'lizinq', label: 'Lizinq' },
  { value: 'konsalting', label: 'Konsalting' },
  { value: 'boshqa', label: 'Boshqa' },
]

const EMPTY: Partial<Institution> = { name_uz: '', name_ru: '', type: 'bank', is_active: true, is_featured: false }

const columns: Column<Institution>[] = [
  { key: 'name_uz', label: 'Nomi (UZ)' },
  { key: 'name_ru', label: 'Nomi (RU)' },
  { key: 'type', label: 'Turi', render: (r) => <Badge variant="outline">{r.type}</Badge> },
  { key: 'license_number', label: 'Litsenziya' },
  { key: 'is_featured', label: '⭐', render: (r) => r.is_featured ? '⭐' : '—' },
  { key: 'is_active', label: 'Holati', render: (r) => (
    <Badge className={r.is_active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}>
      {r.is_active ? 'Faol' : 'Nofaol'}
    </Badge>
  ) },
]

export default function AdminInstitutlarPage() {
  const [data, setData] = useState<Institution[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<Institution | null>(null)
  const [form, setForm] = useState<Partial<Institution>>(EMPTY)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function load() {
    const res = await fetch('/api/admin/institutions')
    const json = await res.json()
    setData(json.data ?? [])
    setLoading(false)
  }

  useEffect(() => {
    fetch('/api/admin/institutions').then(r => r.json()).then(json => {
      setData(json.data ?? [])
      setLoading(false)
    })
  }, [])

  function openAdd() { setEditing(null); setForm(EMPTY); setError(null); setShowForm(true) }
  function openEdit(row: Institution) { setEditing(row); setForm(row); setError(null); setShowForm(true) }

  async function handleSave() {
    setSaving(true)
    setError(null)
    const url = editing ? `/api/admin/institutions/${editing.id}` : '/api/admin/institutions'
    const method = editing ? 'PATCH' : 'POST'
    const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
    setSaving(false)
    if (!res.ok) {
      const json = await res.json().catch(() => null)
      setError(json?.error ?? 'Saqlashda xatolik yuz berdi')
      return
    }
    setShowForm(false)
    load()
  }

  async function handleDelete(row: Institution) {
    if (!confirm(`"${row.name_uz}" ni o'chirasizmi?`)) return
    const res = await fetch(`/api/admin/institutions/${row.id}`, { method: 'DELETE' })
    if (!res.ok) {
      alert('O\'chirishda xatolik yuz berdi')
      return
    }
    load()
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-xl font-bold text-slate-900">Institutlar</h1>
        <Button onClick={openAdd} size="sm" className="bg-emerald-600 hover:bg-emerald-700">
          + Qo&apos;shish
        </Button>
      </div>

      {loading ? (
        <p className="text-slate-400 text-sm">Yuklanmoqda...</p>
      ) : (
        <DataTable columns={columns} data={data} onEdit={openEdit} onDelete={handleDelete} />
      )}

      {/* Drawer / Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowForm(false)} />
          <div className="relative ml-auto w-full max-w-sm bg-white h-full shadow-xl flex flex-col">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
              <h2 className="font-semibold text-slate-800">{editing ? 'Tahrirlash' : 'Yangi institut'}</h2>
              <button onClick={() => setShowForm(false)} className="text-slate-400 hover:text-slate-600 text-xl">×</button>
            </div>
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              <div>
                <label className="text-xs font-medium text-slate-600 mb-1 block">Nomi (UZ) *</label>
                <Input value={form.name_uz ?? ''} onChange={e => setForm(f => ({ ...f, name_uz: e.target.value }))} />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-600 mb-1 block">Nomi (RU)</label>
                <Input value={form.name_ru ?? ''} onChange={e => setForm(f => ({ ...f, name_ru: e.target.value }))} />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-600 mb-1 block">Turi *</label>
                <Select value={form.type ?? 'bank'} onValueChange={v => setForm(f => ({ ...f, type: v as InstitutionType }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {TYPE_OPTIONS.map(o => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-600 mb-1 block">Litsenziya raqami</label>
                <Input value={form.license_number ?? ''} onChange={e => setForm(f => ({ ...f, license_number: e.target.value }))} />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-600 mb-1 block">Veb-sayt</label>
                <Input value={form.website ?? ''} onChange={e => setForm(f => ({ ...f, website: e.target.value }))} placeholder="https://" />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-600 mb-1 block">Telefon</label>
                <Input value={form.phone ?? ''} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
              </div>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                  <input type="checkbox" checked={form.is_active ?? true}
                    onChange={e => setForm(f => ({ ...f, is_active: e.target.checked }))} />
                  Faol
                </label>
                <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                  <input type="checkbox" checked={form.is_featured ?? false}
                    onChange={e => setForm(f => ({ ...f, is_featured: e.target.checked }))} />
                  Tavsiya etilgan
                </label>
              </div>
              {error && <p className="text-sm text-red-500">{error}</p>}
            </div>
            <div className="px-5 py-4 border-t border-slate-100 flex gap-2">
              <Button onClick={handleSave} disabled={saving} className="flex-1 bg-emerald-600 hover:bg-emerald-700">
                {saving ? 'Saqlanmoqda...' : 'Saqlash'}
              </Button>
              <Button variant="outline" onClick={() => setShowForm(false)}>Bekor</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
