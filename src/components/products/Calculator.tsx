'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { calculateMurabaha, calculateIjarah } from '@/utils/calculator'
import { useLocalize } from '@/lib/script-context'

function fmt(n: number) {
  return new Intl.NumberFormat('uz-UZ').format(n) + ' so\'m'
}

export default function Calculator() {
  const t = useLocalize()
  const [type, setType] = useState<'murabaha' | 'ijarah'>('murabaha')
  const [amount, setAmount] = useState('')
  const [rate, setRate] = useState('')
  const [term, setTerm] = useState('')
  const [result, setResult] = useState<null | { monthlyPayment?: number; monthlyRent?: number; totalAmount: number; totalProfit?: number }>(null)

  function handleCalc() {
    const p = parseFloat(amount.replace(/\s/g, ''))
    const r = parseFloat(rate)
    const t = parseInt(term)
    if (!p || !r || !t) return
    if (type === 'murabaha') {
      setResult(calculateMurabaha(p, r, t))
    } else {
      setResult(calculateIjarah(p, r, t))
    }
  }

  return (
    <Card className="border-slate-100">
      <CardHeader>
        <CardTitle className="text-lg text-slate-800">{t('Hisoblash')}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        {/* Type select */}
        <div>
          <label className="text-sm font-medium text-slate-700 mb-1.5 block">{t('Shartnoma turi')}</label>
          <Select value={type} onValueChange={(v) => { setType(v as 'murabaha' | 'ijarah'); setResult(null) }}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="murabaha">Murabaha</SelectItem>
              <SelectItem value="ijarah">Ijarah</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Amount */}
        <div>
          <label className="text-sm font-medium text-slate-700 mb-1.5 block">
            {type === 'murabaha' ? t("Kredit summasi (so'm)") : t("Aktiv qiymati (so'm)")}
          </label>
          <Input
            type="number"
            placeholder={t('Masalan: 200000000')}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

        {/* Rate */}
        <div>
          <label className="text-sm font-medium text-slate-700 mb-1.5 block">{t('Yillik foyda stavkasi (%)')}</label>
          <Input
            type="number"
            placeholder={t('Masalan: 22')}
            value={rate}
            onChange={(e) => setRate(e.target.value)}
          />
        </div>

        {/* Term */}
        <div>
          <label className="text-sm font-medium text-slate-700 mb-1.5 block">{t('Muddat (oy)')}</label>
          <Input
            type="number"
            placeholder={t('Masalan: 36')}
            value={term}
            onChange={(e) => setTerm(e.target.value)}
          />
        </div>

        <Button onClick={handleCalc} className="w-full bg-emerald-600 hover:bg-emerald-700">
          {t('Hisoblash')}
        </Button>

        {/* Result */}
        {result && (
          <div className="rounded-lg bg-emerald-50 border border-emerald-100 p-4 space-y-3">
            <h3 className="font-semibold text-emerald-800 text-sm">{t('Hisoblash natijasi')}</h3>
            <div className="grid grid-cols-1 gap-2 text-sm">
              {'monthlyPayment' in result && result.monthlyPayment && (
                <div className="flex justify-between">
                  <span className="text-slate-600">{t("Oylik to'lov:")}</span>
                  <span className="font-bold text-slate-900">{t(fmt(result.monthlyPayment))}</span>
                </div>
              )}
              {'monthlyRent' in result && result.monthlyRent && (
                <div className="flex justify-between">
                  <span className="text-slate-600">{t('Oylik ijara:')}</span>
                  <span className="font-bold text-slate-900">{t(fmt(result.monthlyRent))}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-slate-600">{t("Jami to'lov:")}</span>
                <span className="font-bold text-slate-900">{t(fmt(result.totalAmount))}</span>
              </div>
              {result.totalProfit !== undefined && (
                <div className="flex justify-between">
                  <span className="text-slate-600">{t('Jami foyda (bank uchun):')}</span>
                  <span className="font-semibold text-emerald-700">{t(fmt(result.totalProfit))}</span>
                </div>
              )}
            </div>
            <p className="text-xs text-slate-400 pt-1">
              {t("Bu taxminiy hisob-kitob. Aniq shartlar tashkilotning o'ziga xos to'lov jadvaliga qarab farq qilishi mumkin — yakuniy shartlar uchun tashkilot bilan bog'laning.")}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
