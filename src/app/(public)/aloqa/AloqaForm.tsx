'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { useLocalize } from '@/lib/script-context'

export default function AloqaForm() {
  const t = useLocalize()
  const [state, setState] = useState<'idle' | 'loading' | 'done' | 'error'>('idle')
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setState('loading')
    try {
      const res = await fetch('/api/contact', {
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
      <div className="text-center py-10 border-2 border-dashed border-emerald-200 rounded-xl">
        <div className="text-4xl mb-3">✅</div>
        <h3 className="font-semibold text-slate-800 mb-1">{t('Xabaringiz yuborildi!')}</h3>
        <p className="text-sm text-slate-500">{t('24 soat ichida javob beramiz.')}</p>
      </div>
    )
  }

  const f = (k: string, v: string) => setForm(p => ({ ...p, [k]: v }))

  return (
    <form onSubmit={submit} className="space-y-4">
      <div>
        <label className="text-sm font-medium text-slate-700 mb-1.5 block">{t('Ismingiz')} *</label>
        <Input required value={form.name} onChange={e => f('name', e.target.value)} placeholder={t("To'liq ismingiz")} />
      </div>
      <div>
        <label className="text-sm font-medium text-slate-700 mb-1.5 block">Email *</label>
        <Input required type="email" value={form.email} onChange={e => f('email', e.target.value)} placeholder="email@example.com" />
      </div>
      <div>
        <label className="text-sm font-medium text-slate-700 mb-1.5 block">{t('Xabar')} *</label>
        <textarea
          required
          rows={5}
          value={form.message}
          onChange={e => f('message', e.target.value)}
          placeholder={t('Savolingiz yoki taklifingiz...')}
          className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2.5 resize-none focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
        />
      </div>
      {state === 'error' && (
        <p className="text-sm text-red-500">{t("Xatolik yuz berdi. Iltimos qaytadan urinib ko'ring.")}</p>
      )}
      <Button type="submit" disabled={state === 'loading'} className="w-full bg-emerald-600 hover:bg-emerald-700">
        {state === 'loading' ? t('Yuborilmoqda...') : t('Xabar yuborish')}
      </Button>
    </form>
  )
}
