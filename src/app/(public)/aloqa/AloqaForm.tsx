'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

export default function AloqaForm() {
  const [state, setState] = useState<'idle' | 'loading' | 'done'>('idle')
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setState('loading')
    await new Promise(r => setTimeout(r, 700))
    setState('done')
  }

  if (state === 'done') {
    return (
      <div className="text-center py-10 border-2 border-dashed border-emerald-200 rounded-xl">
        <div className="text-4xl mb-3">✅</div>
        <h3 className="font-semibold text-slate-800 mb-1">Xabaringiz yuborildi!</h3>
        <p className="text-sm text-slate-500">24 soat ichida javob beramiz.</p>
      </div>
    )
  }

  const f = (k: string, v: string) => setForm(p => ({ ...p, [k]: v }))

  return (
    <form onSubmit={submit} className="space-y-4">
      <div>
        <label className="text-sm font-medium text-slate-700 mb-1.5 block">Ismingiz *</label>
        <Input required value={form.name} onChange={e => f('name', e.target.value)} placeholder="To'liq ismingiz" />
      </div>
      <div>
        <label className="text-sm font-medium text-slate-700 mb-1.5 block">Email *</label>
        <Input required type="email" value={form.email} onChange={e => f('email', e.target.value)} placeholder="email@example.com" />
      </div>
      <div>
        <label className="text-sm font-medium text-slate-700 mb-1.5 block">Xabar *</label>
        <textarea
          required
          rows={5}
          value={form.message}
          onChange={e => f('message', e.target.value)}
          placeholder="Savolingiz yoki taklifingiz..."
          className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2.5 resize-none focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
        />
      </div>
      <Button type="submit" disabled={state === 'loading'} className="w-full bg-emerald-600 hover:bg-emerald-700">
        {state === 'loading' ? 'Yuborilmoqda...' : 'Xabar yuborish'}
      </Button>
    </form>
  )
}
