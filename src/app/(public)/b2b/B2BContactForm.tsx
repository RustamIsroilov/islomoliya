'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useLocalize } from '@/lib/script-context'

export default function B2BContactForm() {
  const t = useLocalize()
  const [state, setState] = useState<'idle' | 'loading' | 'done' | 'error'>('idle')
  const [form, setForm] = useState({ company: '', email: '', phone: '', org_type: '', plan: '' })

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setState('loading')
    try {
      const res = await fetch('/api/b2b-leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error()
      setState('done')
    } catch {
      setState('error')
    }
  }

  if (state === 'done') {
    return (
      <div className="text-center py-10 border border-dashed border-emerald-200 rounded-xl">
        <div className="text-4xl mb-3">✅</div>
        <h3 className="font-semibold text-slate-800 mb-1">{t("So'rovingiz qabul qilindi!")}</h3>
        <p className="text-sm text-slate-500">{t("1–2 ish kuni ichida bog'lanamiz.")}</p>
      </div>
    )
  }

  return (
    <form onSubmit={submit} className="space-y-4 bg-slate-50 p-6 rounded-xl border border-slate-100">
      <div>
        <label className="text-sm font-medium text-slate-700 mb-1.5 block">{t('Kompaniya nomi')} *</label>
        <Input required value={form.company} onChange={e => setForm(f => ({ ...f, company: e.target.value }))} placeholder={t('MChJ / Bank nomi')} />
      </div>
      <div>
        <label className="text-sm font-medium text-slate-700 mb-1.5 block">Email *</label>
        <Input required type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="info@company.uz" />
      </div>
      <div>
        <label className="text-sm font-medium text-slate-700 mb-1.5 block">{t('Telefon')}</label>
        <Input type="tel" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} placeholder="+998 90 000 00 00" />
      </div>
      <div>
        <label className="text-sm font-medium text-slate-700 mb-1.5 block">{t('Tashkilot turi')} *</label>
        <Select required value={form.org_type} onValueChange={v => setForm(f => ({ ...f, org_type: v ?? '' }))}>
          <SelectTrigger><SelectValue placeholder={t('Tanlang')} /></SelectTrigger>
          <SelectContent>
            {[['bank','Bank'], ['mfo','MFO'], ['lizinq','Lizinq'], ['audit','Audit firma'], ['boshqa','Boshqa']].map(([v,l]) => (
              <SelectItem key={v} value={v}>{t(l)}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div>
        <label className="text-sm font-medium text-slate-700 mb-1.5 block">{t('Qiziqtirgan tarif')}</label>
        <Select value={form.plan} onValueChange={v => setForm(f => ({ ...f, plan: v ?? '' }))}>
          <SelectTrigger><SelectValue placeholder={t('Tanlang (ixtiyoriy)')} /></SelectTrigger>
          <SelectContent>
            <SelectItem value="starter">Starter — $49/{t('oy')}</SelectItem>
            <SelectItem value="pro">Pro — $149/{t('oy')}</SelectItem>
            <SelectItem value="premium">Premium — $399/{t('oy')}</SelectItem>
            <SelectItem value="trial">{t('Bepul sinov')}</SelectItem>
          </SelectContent>
        </Select>
      </div>
      {state === 'error' && (
        <p className="text-sm text-red-500">{t("Xatolik yuz berdi. Iltimos qaytadan urinib ko'ring.")}</p>
      )}
      <Button type="submit" disabled={state === 'loading'} className="w-full bg-emerald-600 hover:bg-emerald-700">
        {state === 'loading' ? t('Yuborilmoqda...') : t("So'rov yuborish")}
      </Button>
    </form>
  )
}
