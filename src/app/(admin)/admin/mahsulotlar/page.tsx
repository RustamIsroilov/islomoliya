'use client'

import { useEffect, useState } from 'react'
import DataTable from '@/components/admin/DataTable'
import type { Column } from '@/components/admin/DataTable'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import type { Product, ContractType, ProductCategory, Currency, ClientTarget, Institution } from '@/lib/types'
import { ALL_INSTRUMENTS, contractLabel } from '@/lib/instruments'

type ProductWithInst = Product & { institution?: { name_uz: string } }

const columns: Column<ProductWithInst>[] = [
  { key: 'name_uz', label: 'Mahsulot' },
  { key: 'institution', label: 'Muassasa', render: r => r.institution?.name_uz ?? '—' },
  { key: 'contract_type', label: 'Shartnoma', render: r => <Badge className="bg-emerald-100 text-emerald-700">{contractLabel(r.contract_type)}</Badge> },
  { key: 'profit_rate_min', label: 'Stavka', render: r => `${r.profit_rate_min}%–${r.profit_rate_max}%` },
  { key: 'target_client', label: 'Mijoz' },
  { key: 'is_active', label: 'Holati', render: r => (
    <Badge className={r.is_active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}>
      {r.is_active ? 'Faol' : 'Nofaol'}
    </Badge>
  ) },
]

const EMPTY_FORM = {
  institution_id: '', name_uz: '', name_ru: '', category: 'uy' as ProductCategory,
  contract_type: 'murabaha' as ContractType, min_amount: '', max_amount: '',
  profit_rate_min: '', profit_rate_max: '', term_min_months: '', term_max_months: '',
  currency: 'UZS' as Currency, target_client: 'jismoniy' as ClientTarget,
  description_uz: '', is_active: true,
}

export default function AdminMahsulotlarPage() {
  const [data, setData] = useState<ProductWithInst[]>([])
  const [institutions, setInstitutions] = useState<Institution[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<ProductWithInst | null>(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function load() {
    const [pRes, iRes] = await Promise.all([
      fetch('/api/admin/products'),
      fetch('/api/admin/institutions'),
    ])
    const [pJson, iJson] = await Promise.all([pRes.json(), iRes.json()])
    setData(pJson.data ?? [])
    setInstitutions(iJson.data ?? [])
    setLoading(false)
  }

  useEffect(() => {
    Promise.all([
      fetch('/api/admin/products').then(r => r.json()),
      fetch('/api/admin/institutions').then(r => r.json()),
    ]).then(([pJson, iJson]) => {
      setData(pJson.data ?? [])
      setInstitutions(iJson.data ?? [])
      setLoading(false)
    })
  }, [])

  function openAdd() {
    setEditing(null)
    setForm(EMPTY_FORM)
    setError(null)
    setShowForm(true)
  }

  function openEdit(row: ProductWithInst) {
    setEditing(row)
    setForm({
      institution_id: row.institution_id, name_uz: row.name_uz, name_ru: row.name_ru,
      category: row.category, contract_type: row.contract_type,
      min_amount: String(row.min_amount), max_amount: String(row.max_amount),
      profit_rate_min: String(row.profit_rate_min), profit_rate_max: String(row.profit_rate_max),
      term_min_months: String(row.term_min_months), term_max_months: String(row.term_max_months),
      currency: row.currency, target_client: row.target_client,
      description_uz: row.description_uz ?? '', is_active: row.is_active,
    })
    setError(null)
    setShowForm(true)
  }

  async function handleSave() {
    setSaving(true)
    setError(null)
    const payload = {
      ...form,
      min_amount: Number(form.min_amount), max_amount: Number(form.max_amount),
      profit_rate_min: Number(form.profit_rate_min), profit_rate_max: Number(form.profit_rate_max),
      term_min_months: Number(form.term_min_months), term_max_months: Number(form.term_max_months),
    }
    const url = editing ? `/api/admin/products/${editing.id}` : '/api/admin/products'
    const method = editing ? 'PATCH' : 'POST'
    const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
    setSaving(false)
    if (!res.ok) {
      const json = await res.json().catch(() => null)
      setError(json?.error ?? 'Saqlashda xatolik yuz berdi')
      return
    }
    setShowForm(false)
    load()
  }

  async function handleDelete(row: ProductWithInst) {
    if (!confirm(`"${row.name_uz}" ni o'chirasizmi?`)) return
    const res = await fetch(`/api/admin/products/${row.id}`, { method: 'DELETE' })
    if (!res.ok) {
      alert('O\'chirishda xatolik yuz berdi')
      return
    }
    load()
  }

  const f = (key: string, value: string) => setForm(p => ({ ...p, [key]: value }))

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-xl font-bold text-slate-900">Mahsulotlar</h1>
        <Button onClick={openAdd} size="sm" className="bg-emerald-600 hover:bg-emerald-700">+ Qo&apos;shish</Button>
      </div>

      {loading ? <p className="text-slate-400 text-sm">Yuklanmoqda...</p>
        : <DataTable columns={columns} data={data} onEdit={openEdit} onDelete={handleDelete} />}

      {showForm && (
        <div className="fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowForm(false)} />
          <div className="relative ml-auto w-full max-w-md bg-white h-full shadow-xl flex flex-col">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
              <h2 className="font-semibold text-slate-800">{editing ? 'Mahsulotni tahrirlash' : 'Yangi mahsulot'}</h2>
              <button onClick={() => setShowForm(false)} className="text-slate-400 hover:text-slate-600 text-xl">×</button>
            </div>
            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              <div>
                <label className="text-xs font-medium text-slate-600 mb-1 block">Muassasa *</label>
                <Select value={form.institution_id} onValueChange={v => f('institution_id', v ?? '')}>
                  <SelectTrigger><SelectValue placeholder="Tanlang" /></SelectTrigger>
                  <SelectContent>
                    {institutions.map(i => <SelectItem key={i.id} value={i.id}>{i.name_uz}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-600 mb-1 block">Nomi (UZ) *</label>
                <Input value={form.name_uz} onChange={e => f('name_uz', e.target.value)} />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-600 mb-1 block">Nomi (RU)</label>
                <Input value={form.name_ru} onChange={e => f('name_ru', e.target.value)} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-slate-600 mb-1 block">Shartnoma *</label>
                  <Select value={form.contract_type} onValueChange={v => f('contract_type', v ?? 'murabaha')}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {ALL_INSTRUMENTS.map(i =>
                        <SelectItem key={i.slug} value={i.slug}>{i.name_uz}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-600 mb-1 block">Kategoriya *</label>
                  <Select value={form.category} onValueChange={v => f('category', v ?? 'uy')}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {[['uy','Uy-joy'],['mashina','Avtomobil'],['biznes','Biznes'],['depozit','Depozit'],['boshqa','Boshqa']].map(([v,l]) =>
                        <SelectItem key={v} value={v}>{l}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-slate-600 mb-1 block">Min. summa</label>
                  <Input type="number" value={form.min_amount} onChange={e => f('min_amount', e.target.value)} />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-600 mb-1 block">Max. summa</label>
                  <Input type="number" value={form.max_amount} onChange={e => f('max_amount', e.target.value)} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-slate-600 mb-1 block">Min. stavka %</label>
                  <Input type="number" step="0.1" value={form.profit_rate_min} onChange={e => f('profit_rate_min', e.target.value)} />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-600 mb-1 block">Max. stavka %</label>
                  <Input type="number" step="0.1" value={form.profit_rate_max} onChange={e => f('profit_rate_max', e.target.value)} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-slate-600 mb-1 block">Min. muddat (oy)</label>
                  <Input type="number" value={form.term_min_months} onChange={e => f('term_min_months', e.target.value)} />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-600 mb-1 block">Max. muddat (oy)</label>
                  <Input type="number" value={form.term_max_months} onChange={e => f('term_max_months', e.target.value)} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-slate-600 mb-1 block">Valyuta</label>
                  <Select value={form.currency} onValueChange={v => f('currency', v ?? 'UZS')}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="UZS">UZS</SelectItem>
                      <SelectItem value="USD">USD</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-600 mb-1 block">Mijoz turi</label>
                  <Select value={form.target_client} onValueChange={v => f('target_client', v ?? 'jismoniy')}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="jismoniy">Jismoniy</SelectItem>
                      <SelectItem value="yuridik">Yuridik</SelectItem>
                      <SelectItem value="ikkalasi">Ikkalasi</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-600 mb-1 block">Tavsif (UZ)</label>
                <textarea
                  value={form.description_uz}
                  onChange={e => f('description_uz', e.target.value)}
                  rows={3}
                  className="w-full text-sm border border-slate-200 rounded-md px-3 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                <input type="checkbox" checked={form.is_active}
                  onChange={e => setForm(p => ({ ...p, is_active: e.target.checked }))} />
                Faol
              </label>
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
