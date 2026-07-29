'use client'

import { useEffect, useState } from 'react'
import DataTable from '@/components/admin/DataTable'
import type { Column } from '@/components/admin/DataTable'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import type {
  AgentItem, AgentItemKind, AgentItemStatus, AgentProductFields, AgentSource, AgentSourceType,
} from '@/lib/types'

// ── Ko'rinish lug'atlari ─────────────────────────────────────

const KIND_LABEL: Record<AgentItemKind, string> = {
  yangi_mahsulot: 'Yangi mahsulot',
  mahsulot_yangilash: "Mahsulot o'zgarishi",
  yangi_institut: 'Yangi tashkilot',
  malumot: "Ma'lumot",
}

const KIND_CLASS: Record<AgentItemKind, string> = {
  yangi_mahsulot: 'bg-emerald-100 text-emerald-700',
  mahsulot_yangilash: 'bg-amber-100 text-amber-700',
  yangi_institut: 'bg-blue-100 text-blue-700',
  malumot: 'bg-slate-100 text-slate-600',
}

const STATUS_LABEL: Record<AgentItemStatus, string> = {
  pending: 'Kutilmoqda',
  approved: 'Tasdiqlangan',
  rejected: 'Rad etilgan',
}

const FIELD_LABEL: Record<string, string> = {
  name_uz: 'Nomi',
  category: 'Kategoriya',
  contract_type: 'Shartnoma',
  min_amount: 'Min summa',
  max_amount: 'Max summa',
  profit_rate_min: 'Stavka min (%)',
  profit_rate_max: 'Stavka max (%)',
  term_min_months: 'Muddat min (oy)',
  term_max_months: 'Muddat max (oy)',
  currency: 'Valyuta',
  target_client: 'Mijoz',
  description_uz: 'Tavsif',
}

function fmtVal(key: string, value: unknown): string {
  if (value === null || value === undefined) return '—'
  if ((key === 'min_amount' || key === 'max_amount') && typeof value === 'number') {
    return value.toLocaleString('uz-UZ')
  }
  return String(value)
}

function fmtDate(iso?: string): string {
  if (!iso) return '—'
  const d = new Date(iso)
  return `${d.toLocaleDateString('uz-UZ')} ${d.toTimeString().slice(0, 5)}`
}

// ── Taklif tarkibini ko'rsatish ──────────────────────────────

function ProductFieldsGrid({ fields }: { fields: AgentProductFields }) {
  const entries = Object.entries(fields).filter(([k]) => k in FIELD_LABEL)
  if (entries.length === 0) return null
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-1 text-sm">
      {entries.map(([k, v]) => (
        <div key={k}>
          <span className="text-slate-400">{FIELD_LABEL[k]}: </span>
          <span className="text-slate-700">{fmtVal(k, v)}</span>
        </div>
      ))}
    </div>
  )
}

function PayloadView({ item }: { item: AgentItem }) {
  const p = item.payload ?? {}

  if (item.kind === 'yangi_mahsulot') {
    return (
      <div className="mt-2 rounded-md bg-slate-50 border border-slate-100 p-3 space-y-2">
        <div className="text-sm">
          <span className="text-slate-400">Tashkilot: </span>
          <span className="font-medium text-slate-800">{p.institution_name}</span>
          {p.institution_type && <Badge className="ml-2 bg-slate-200 text-slate-600">{p.institution_type}</Badge>}
        </div>
        {p.product && <ProductFieldsGrid fields={p.product} />}
      </div>
    )
  }

  if (item.kind === 'mahsulot_yangilash') {
    const changes = p.changes ?? {}
    const current = p.current ?? {}
    return (
      <div className="mt-2 rounded-md bg-slate-50 border border-slate-100 p-3 space-y-1.5">
        <div className="text-sm font-medium text-slate-800">
          {p.product_name}
          {p.institution_name && <span className="text-slate-400 font-normal"> — {p.institution_name}</span>}
        </div>
        {Object.entries(changes).map(([k, v]) => (
          <div key={k} className="flex flex-wrap items-center gap-2 text-sm">
            <span className="text-slate-500 min-w-32">{FIELD_LABEL[k] ?? k}</span>
            <span className="text-red-400 line-through">{fmtVal(k, (current as Record<string, unknown>)[k])}</span>
            <span className="text-slate-400">→</span>
            <span className="text-emerald-700 font-semibold">{fmtVal(k, v)}</span>
          </div>
        ))}
      </div>
    )
  }

  if (item.kind === 'yangi_institut' && p.institution) {
    return (
      <div className="mt-2 rounded-md bg-slate-50 border border-slate-100 p-3 text-sm space-x-4">
        <span className="font-medium text-slate-800">{p.institution.name_uz}</span>
        <Badge className="bg-slate-200 text-slate-600">{p.institution.type}</Badge>
        {p.institution.website && <span className="text-slate-500">{p.institution.website}</span>}
        {p.institution.phone && <span className="text-slate-500">{p.institution.phone}</span>}
      </div>
    )
  }

  return null
}

// ── Asosiy sahifa ────────────────────────────────────────────

export default function AdminAgentPage() {
  const [items, setItems] = useState<AgentItem[]>([])
  const [sources, setSources] = useState<AgentSource[]>([])
  const [loading, setLoading] = useState(true)
  const [tab, setTab] = useState<'takliflar' | 'manbalar'>('takliflar')
  const [statusFilter, setStatusFilter] = useState<AgentItemStatus>('pending')
  const [busyId, setBusyId] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const [srcForm, setSrcForm] = useState({ name: '', type: 'sayt' as AgentSourceType, url: '' })
  const [srcSaving, setSrcSaving] = useState(false)

  async function load() {
    try {
      const [iRes, sRes] = await Promise.all([
        fetch('/api/admin/agent/items'),
        fetch('/api/admin/agent/sources'),
      ])
      const [iJson, sJson] = await Promise.all([iRes.json(), sRes.json()])
      setItems(iJson.data ?? [])
      setSources(sJson.data ?? [])
    } catch {
      setError("Ma'lumotlarni yuklab bo'lmadi")
    }
    setLoading(false)
  }

  useEffect(() => {
    Promise.all([
      fetch('/api/admin/agent/items').then((r) => r.json()),
      fetch('/api/admin/agent/sources').then((r) => r.json()),
    ])
      .then(([iJson, sJson]) => {
        setItems(iJson.data ?? [])
        setSources(sJson.data ?? [])
        setLoading(false)
      })
      .catch(() => {
        setError("Ma'lumotlarni yuklab bo'lmadi")
        setLoading(false)
      })
  }, [])

  async function act(item: AgentItem, action: 'approve' | 'reject') {
    setBusyId(item.id)
    setError(null)
    const res = await fetch(`/api/admin/agent/items/${item.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action }),
    })
    setBusyId(null)
    if (!res.ok) {
      const json = await res.json().catch(() => null)
      setError(json?.error ?? 'Amalda xatolik yuz berdi')
    }
    load()
  }

  async function addSource() {
    if (!srcForm.name.trim() || !srcForm.url.trim()) {
      setError("Manba nomi va URL'ini kiriting")
      return
    }
    setSrcSaving(true)
    setError(null)
    const res = await fetch('/api/admin/agent/sources', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(srcForm),
    })
    setSrcSaving(false)
    if (!res.ok) {
      const json = await res.json().catch(() => null)
      setError(json?.error ?? "Manba qo'shishda xatolik")
      return
    }
    setSrcForm({ name: '', type: 'sayt', url: '' })
    load()
  }

  async function toggleSource(s: AgentSource) {
    await fetch(`/api/admin/agent/sources/${s.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ is_active: !s.is_active }),
    })
    load()
  }

  async function deleteSource(s: AgentSource) {
    if (!confirm(`"${s.name}" manbasini o'chirasizmi?`)) return
    await fetch(`/api/admin/agent/sources/${s.id}`, { method: 'DELETE' })
    load()
  }

  const counts = {
    pending: items.filter((i) => i.status === 'pending').length,
    approved: items.filter((i) => i.status === 'approved').length,
    rejected: items.filter((i) => i.status === 'rejected').length,
  }
  const visible = items.filter((i) => i.status === statusFilter)

  const sourceColumns: Column<AgentSource>[] = [
    { key: 'name', label: 'Nomi' },
    { key: 'type', label: 'Turi', render: (s) => (
      <Badge className={s.type === 'telegram' ? 'bg-sky-100 text-sky-700' : 'bg-violet-100 text-violet-700'}>
        {s.type === 'telegram' ? 'Telegram' : 'Sayt'}
      </Badge>
    ) },
    { key: 'url', label: 'Manzil', render: (s) => (
      <span className="text-xs text-slate-500 break-all">{s.url}</span>
    ) },
    { key: 'last_checked_at', label: 'Oxirgi tekshiruv', render: (s) => (
      <div className="text-xs">
        <div>{fmtDate(s.last_checked_at)}</div>
        {s.last_status && (
          <div
            className={s.last_status.startsWith('ok') ? 'text-emerald-600' : 'text-red-500'}
            title={s.last_status}
          >
            {s.last_status.slice(0, 60)}
          </div>
        )}
      </div>
    ) },
    { key: 'is_active', label: 'Holati', render: (s) => (
      <button onClick={() => toggleSource(s)} title="Yoqish/o'chirish">
        <Badge className={s.is_active ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}>
          {s.is_active ? 'Faol' : "O'chiq"}
        </Badge>
      </button>
    ) },
  ]

  if (loading) {
    return <div className="text-slate-400 text-sm py-12 text-center">Yuklanmoqda…</div>
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <h1 className="text-xl font-bold text-slate-900">AI Agent</h1>
      </div>
      <p className="text-sm text-slate-500 mb-5">
        Agent har kuni manbalarni tekshirib, topilgan ma&apos;lumotlarni shu yerga taklif sifatida
        qo&apos;yadi. Siz tasdiqlagan takliflargina saytga chiqadi.
      </p>

      {error && (
        <div className="mb-4 rounded-md border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-600">
          {error}
        </div>
      )}

      {/* Tab tugmalari */}
      <div className="flex gap-2 mb-5">
        <Button
          size="sm"
          variant={tab === 'takliflar' ? 'default' : 'outline'}
          className={tab === 'takliflar' ? 'bg-emerald-600 hover:bg-emerald-700' : ''}
          onClick={() => setTab('takliflar')}
        >
          Takliflar{counts.pending > 0 ? ` (${counts.pending})` : ''}
        </Button>
        <Button
          size="sm"
          variant={tab === 'manbalar' ? 'default' : 'outline'}
          className={tab === 'manbalar' ? 'bg-emerald-600 hover:bg-emerald-700' : ''}
          onClick={() => setTab('manbalar')}
        >
          Manbalar ({sources.length})
        </Button>
      </div>

      {tab === 'takliflar' && (
        <div>
          <div className="flex gap-1.5 mb-4">
            {(Object.keys(STATUS_LABEL) as AgentItemStatus[]).map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                  statusFilter === s
                    ? 'bg-slate-800 text-white'
                    : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                }`}
              >
                {STATUS_LABEL[s]} ({counts[s]})
              </button>
            ))}
          </div>

          {visible.length === 0 ? (
            <div className="text-center py-12 text-slate-400 border border-dashed border-slate-200 rounded-lg text-sm">
              {statusFilter === 'pending'
                ? "Kutilayotgan taklif yo'q — agent keyingi ishga tushganda yangilari paydo bo'ladi"
                : "Bu bo'limda hozircha hech narsa yo'q"}
            </div>
          ) : (
            <div className="space-y-3">
              {visible.map((item) => (
                <div key={item.id} className="rounded-lg border border-slate-200 bg-white p-4">
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <Badge className={KIND_CLASS[item.kind]}>{KIND_LABEL[item.kind]}</Badge>
                    {item.source?.name && (
                      <Badge className="bg-slate-100 text-slate-500">{item.source.name}</Badge>
                    )}
                    <span className="text-xs text-slate-400 ml-auto">{fmtDate(item.created_at)}</span>
                  </div>

                  <div className="font-semibold text-slate-900 text-sm">{item.title_uz}</div>
                  <p className="text-sm text-slate-600 mt-1">{item.summary_uz}</p>

                  <PayloadView item={item} />

                  {item.apply_error && (
                    <div className="mt-2 text-xs text-red-500">
                      Tasdiqlashda xato: {item.apply_error}
                    </div>
                  )}

                  <div className="flex items-center gap-2 mt-3">
                    {item.source_url && (
                      <a
                        href={item.source_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-emerald-600 hover:underline mr-auto"
                      >
                        Manbani ochish ↗
                      </a>
                    )}
                    {item.status === 'pending' && (
                      <>
                        <Button
                          size="sm"
                          className="bg-emerald-600 hover:bg-emerald-700 h-8"
                          disabled={busyId === item.id}
                          onClick={() => act(item, 'approve')}
                        >
                          {busyId === item.id ? '…' : 'Tasdiqlash'}
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-8 text-red-500 hover:text-red-600"
                          disabled={busyId === item.id}
                          onClick={() => act(item, 'reject')}
                        >
                          Rad etish
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === 'manbalar' && (
        <div className="space-y-4">
          <div className="rounded-md border border-slate-200 bg-white p-4">
            <div className="text-sm font-medium text-slate-700 mb-3">Yangi manba qo&apos;shish</div>
            <div className="flex flex-wrap gap-2">
              <Input
                placeholder="Nomi (masalan: Apex Moliya)"
                value={srcForm.name}
                onChange={(e) => setSrcForm((p) => ({ ...p, name: e.target.value }))}
                className="w-56"
              />
              <Select
                value={srcForm.type}
                onValueChange={(v) => setSrcForm((p) => ({ ...p, type: (v ?? 'sayt') as AgentSourceType }))}
              >
                <SelectTrigger className="w-36">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sayt">Sayt</SelectItem>
                  <SelectItem value="telegram">Telegram</SelectItem>
                </SelectContent>
              </Select>
              <Input
                placeholder={srcForm.type === 'telegram' ? '@kanal yoki t.me/kanal' : 'https://...'}
                value={srcForm.url}
                onChange={(e) => setSrcForm((p) => ({ ...p, url: e.target.value }))}
                className="w-72"
              />
              <Button
                size="sm"
                className="bg-emerald-600 hover:bg-emerald-700"
                disabled={srcSaving}
                onClick={addSource}
              >
                {srcSaving ? '…' : "+ Qo'shish"}
              </Button>
            </div>
          </div>

          <DataTable columns={sourceColumns} data={sources} onDelete={deleteSource} />

          <p className="text-xs text-slate-400">
            Agent har kuni soat 07:00 (Toshkent) da avtomatik ishga tushadi. Qo&apos;lda ishga
            tushirish: GitHub → Actions → <b>AI Agent</b> → Run workflow.
          </p>
        </div>
      )}
    </div>
  )
}
