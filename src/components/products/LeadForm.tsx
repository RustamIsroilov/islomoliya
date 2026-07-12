'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useLocalize } from '@/lib/script-context'

interface Props {
  productId: string
  institutionId: string
  productName: string
  onClose: () => void
}

type FormState = 'idle' | 'loading' | 'success' | 'error'

export default function LeadForm({ productId, institutionId, productName, onClose }: Props) {
  const t = useLocalize()
  const [clientType, setClientType] = useState<'jismoniy' | 'yuridik'>('jismoniy')
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [companyName, setCompanyName] = useState('')
  const [amount, setAmount] = useState('')
  const [state, setState] = useState<FormState>('idle')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!fullName.trim() || !phone.trim()) return
    setState('loading')

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          product_id: productId,
          institution_id: institutionId,
          client_type: clientType,
          full_name: fullName,
          phone,
          email: email || undefined,
          company_name: companyName || undefined,
          amount_requested: amount ? parseInt(amount) : undefined,
        }),
      })
      if (!res.ok) throw new Error()
      setState('success')
    } catch {
      setState('error')
    }
  }

  if (state === 'success') {
    return (
      <div className="text-center py-8">
        <div className="text-4xl mb-3">✅</div>
        <h3 className="font-semibold text-slate-800 mb-1">{t('Arizangiz qabul qilindi!')}</h3>
        <p className="text-sm text-slate-500 mb-4">
          {t("Tez orada mutaxassisimiz siz bilan bog'lanadi.")}
        </p>
        <Button onClick={onClose} size="sm" variant="outline">{t('Yopish')}</Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <p className="text-xs text-slate-400 mb-3">{t('Mahsulot:')} <span className="font-medium text-slate-600">{t(productName)}</span></p>
      </div>

      {/* Client type */}
      <div>
        <label className="text-sm font-medium text-slate-700 mb-1.5 block">{t('Mijoz turi')}</label>
        <Select value={clientType} onValueChange={(v) => setClientType(v as 'jismoniy' | 'yuridik')}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="jismoniy">{t('Jismoniy shaxs')}</SelectItem>
            <SelectItem value="yuridik">{t('Yuridik shaxs')}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Full name */}
      <div>
        <label className="text-sm font-medium text-slate-700 mb-1.5 block">
          {clientType === 'yuridik' ? t("Mas'ul shaxs F.I.O.") : t("To'liq ismingiz")} <span className="text-red-400">*</span>
        </label>
        <Input
          required
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="Firstname Lastname"
        />
      </div>

      {/* Phone */}
      <div>
        <label className="text-sm font-medium text-slate-700 mb-1.5 block">{t('Telefon')} <span className="text-red-400">*</span></label>
        <Input
          required
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+998 90 123 45 67"
        />
      </div>

      {/* Email */}
      <div>
        <label className="text-sm font-medium text-slate-700 mb-1.5 block">Email</label>
        <Input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="email@example.com"
        />
      </div>

      {/* Company (yuridik only) */}
      {clientType === 'yuridik' && (
        <div>
          <label className="text-sm font-medium text-slate-700 mb-1.5 block">{t('Kompaniya nomi')}</label>
          <Input
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder={t('MChJ / AJ / IE nomi')}
          />
        </div>
      )}

      {/* Amount */}
      <div>
        <label className="text-sm font-medium text-slate-700 mb-1.5 block">{t("So'raladigan summa (so'm)")}</label>
        <Input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder={t('Masalan: 200000000')}
        />
      </div>

      {state === 'error' && (
        <p className="text-sm text-red-500">{t("Xatolik yuz berdi. Iltimos qaytadan urinib ko'ring.")}</p>
      )}

      <div className="flex gap-2 pt-1">
        <Button
          type="submit"
          className="flex-1 bg-emerald-600 hover:bg-emerald-700"
          disabled={state === 'loading'}
        >
          {state === 'loading' ? t('Yuborilmoqda...') : t('Ariza yuborish')}
        </Button>
        <Button type="button" variant="outline" onClick={onClose}>{t('Bekor')}</Button>
      </div>
    </form>
  )
}
