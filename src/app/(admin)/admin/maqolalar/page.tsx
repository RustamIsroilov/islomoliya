'use client'

import { useEffect, useState } from 'react'
import DataTable from '@/components/admin/DataTable'
import type { Column } from '@/components/admin/DataTable'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import type { Article } from '@/lib/types'

const EMPTY = { slug: '', title_uz: '', tag: '', content_uz: '', is_published: true }

export default function AdminMaqolalarPage() {
  const [data, setData] = useState<Article[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<Article | null>(null)
  const [form, setForm] = useState(EMPTY)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function load() {
    const res = await fetch('/api/admin/articles')
    const json = await res.json()
    setData(json.data ?? [])
    setLoading(false)
  }

  useEffect(() => {
    fetch('/api/admin/articles').then(r => r.json()).then(json => {
      setData(json.data ?? [])
      setLoading(false)
    })
  }, [])

  function openAdd() { setEditing(null); setForm(EMPTY); setError(null); setShowForm(true) }
  function openEdit(row: Article) {
    setEditing(row)
    setForm({ slug: row.slug, title_uz: row.title_uz, tag: row.tag ?? '', content_uz: row.content_uz, is_published: row.is_published })
    setError(null)
    setShowForm(true)
  }

  async function handleSave() {
    setSaving(true)
    setError(null)
    const url = editing ? `/api/admin/articles/${editing.id}` : '/api/admin/articles'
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

  async function handleDelete(row: Article) {
    if (!confirm(`"${row.title_uz}" ni o'chirasizmi?`)) return
    const res = await fetch(`/api/admin/articles/${row.id}`, { method: 'DELETE' })
    if (!res.ok) {
      alert('O\'chirishda xatolik yuz berdi')
      return
    }
    load()
  }

  const columns: Column<Article>[] = [
    { key: 'title_uz', label: 'Sarlavha' },
    { key: 'tag', label: 'Teg', render: r => r.tag ? <Badge variant="outline">{r.tag}</Badge> : '—' },
    { key: 'is_published', label: 'Holati', render: r => (
      <Badge className={r.is_published ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}>
        {r.is_published ? 'Chop etilgan' : 'Qoralama'}
      </Badge>
    ) },
    { key: 'created_at', label: 'Sana', render: r => new Date(r.created_at).toLocaleDateString('uz') },
  ]

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-xl font-bold text-slate-900">Maqolalar</h1>
        <Button onClick={openAdd} size="sm" className="bg-emerald-600 hover:bg-emerald-700">+ Qo&apos;shish</Button>
      </div>

      {loading ? <p className="text-slate-400 text-sm">Yuklanmoqda...</p>
        : <DataTable columns={columns} data={data} onEdit={openEdit} onDelete={handleDelete} />}

      {showForm && (
        <div className="fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowForm(false)} />
          <div className="relative ml-auto w-full max-w-lg bg-white h-full shadow-xl flex flex-col">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
              <h2 className="font-semibold text-slate-800">{editing ? 'Maqolani tahrirlash' : 'Yangi maqola'}</h2>
              <button onClick={() => setShowForm(false)} className="text-slate-400 hover:text-slate-600 text-xl">×</button>
            </div>
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              <div>
                <label className="text-xs font-medium text-slate-600 mb-1 block">Sarlavha *</label>
                <Input value={form.title_uz} onChange={e => setForm(f => ({ ...f, title_uz: e.target.value }))} />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-600 mb-1 block">Slug (URL) *</label>
                <Input value={form.slug} onChange={e => setForm(f => ({ ...f, slug: e.target.value }))} placeholder="masalan-shu-tarzda" />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-600 mb-1 block">Teg</label>
                <Input value={form.tag} onChange={e => setForm(f => ({ ...f, tag: e.target.value }))} placeholder="Asoslar, Murabaha, Ijarah..." />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-600 mb-1 block">Matn (lotin) *</label>
                <textarea
                  value={form.content_uz}
                  onChange={e => setForm(f => ({ ...f, content_uz: e.target.value }))}
                  rows={12}
                  className="w-full text-sm border border-slate-200 rounded-md px-3 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono"
                />
                <p className="text-xs text-slate-400 mt-1">Bo&apos;sh qatorlar abzats, **qalin matn**, &quot;- band&quot; ro&apos;yxat sifatida ko&apos;rinadi. Kirill versiyasi avtomatik hosil bo&apos;ladi.</p>
              </div>
              <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                <input type="checkbox" checked={form.is_published}
                  onChange={e => setForm(f => ({ ...f, is_published: e.target.checked }))} />
                Chop etilgan (saytda ko&apos;rinadi)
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
