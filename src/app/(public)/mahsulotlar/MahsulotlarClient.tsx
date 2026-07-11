'use client'

import { useState, useMemo } from 'react'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import ProductCard from '@/components/products/ProductCard'
import { contractLabel } from '@/lib/instruments'
import { useLocalize } from '@/lib/script-context'
import type { Product, ContractType, ProductCategory } from '@/lib/types'

const CATEGORY_FILTERS: { value: ProductCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'Barcha kategoriya' },
  { value: 'uy', label: 'Uy-joy' },
  { value: 'mashina', label: 'Avtomobil' },
  { value: 'biznes', label: 'Biznes' },
  { value: 'depozit', label: 'Depozit' },
]

const CLIENT_FILTERS = [
  { value: 'all', label: 'Barcha mijozlar' },
  { value: 'jismoniy', label: 'Jismoniy shaxs' },
  { value: 'yuridik', label: 'Yuridik shaxs' },
]

interface Props {
  initialProducts: Product[]
  initialContract?: string
}

export default function MahsulotlarClient({ initialProducts, initialContract }: Props) {
  const t = useLocalize()
  // URL ?tur= dan kelgan tur mavjud mahsulotlarda bo'lsa, boshlang'ich filtr qilamiz
  const validInitial = initialProducts.some(p => p.contract_type === initialContract)
    ? (initialContract as ContractType)
    : 'all'

  const [contract, setContract] = useState<ContractType | 'all'>(validInitial)
  const [category, setCategory] = useState<ProductCategory | 'all'>('all')
  const [clientType, setClientType] = useState('all')
  const [search, setSearch] = useState('')

  // Filtr chiplari faqat mavjud mahsulot turlaridan tuziladi
  const contractFilters = useMemo(() => {
    const present = Array.from(new Set(initialProducts.map(p => p.contract_type)))
    return [
      { value: 'all' as const, label: 'Barchasi' },
      ...present.map(value => ({ value, label: contractLabel(value) })),
    ]
  }, [initialProducts])

  const filtered = useMemo(() => {
    return initialProducts.filter((p) => {
      if (contract !== 'all' && p.contract_type !== contract) return false
      if (category !== 'all' && p.category !== category) return false
      if (clientType !== 'all' && p.target_client !== clientType && p.target_client !== 'ikkalasi') return false
      if (search) {
        const q = search.toLowerCase()
        const inName = p.name_uz.toLowerCase().includes(q)
        const inInst = p.institution?.name_uz.toLowerCase().includes(q) ?? false
        if (!inName && !inInst) return false
      }
      return true
    })
  }, [initialProducts, contract, category, clientType, search])

  return (
    <>
      {/* Filters */}
      <div className="mb-6 space-y-3">
        {/* Shartnoma turi — chip buttons */}
        <div className="flex flex-wrap gap-2">
          {contractFilters.map((f) => (
            <button
              key={f.value}
              onClick={() => setContract(f.value)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                contract === f.value
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-emerald-400'
              }`}
            >
              {t(f.label)}
            </button>
          ))}
        </div>

        {/* Category + Client + Search */}
        <div className="flex flex-wrap gap-3">
          <Select value={category} onValueChange={(v) => setCategory(v as ProductCategory | 'all')}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {CATEGORY_FILTERS.map((f) => (
                <SelectItem key={f.value} value={f.value}>{t(f.label)}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={clientType} onValueChange={(v) => setClientType(v ?? 'all')}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {CLIENT_FILTERS.map((f) => (
                <SelectItem key={f.value} value={f.value}>{t(f.label)}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Input
            placeholder={t('Bank yoki mahsulot nomi...')}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-64"
          />
        </div>
      </div>

      {/* Results count */}
      <p className="text-sm text-slate-400 mb-4">
        {filtered.length} {t('ta mahsulot topildi')}
      </p>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 text-slate-400 border border-dashed border-slate-200 rounded-xl">
          <p className="text-lg mb-1">{t('Mahsulot topilmadi')}</p>
          <p className="text-sm">{t("Filtrlarni o'zgartiring yoki qidiruvni tozalang")}</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </>
  )
}
