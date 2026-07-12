'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { useLocalize } from '@/lib/script-context'
import LeadForm from './LeadForm'

interface Props {
  productId: string
  institutionId: string
  productName: string
  triggerLabel?: string
}

export default function LeadModal({ productId, institutionId, productName, triggerLabel }: Props) {
  const [open, setOpen] = useState(false)
  const t = useLocalize()

  return (
    <>
      <Button
        onClick={() => setOpen(true)}
        className="w-full bg-emerald-600 hover:bg-emerald-700"
      >
        {triggerLabel ?? t('Ariza berish')}
      </Button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setOpen(false)}
          />
          {/* Modal */}
          <div className="relative z-10 w-full max-w-md bg-white rounded-xl shadow-xl p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-semibold text-slate-800">{t('Ariza berish')}</h2>
              <button
                onClick={() => setOpen(false)}
                className="text-slate-400 hover:text-slate-600 text-xl leading-none"
              >
                ×
              </button>
            </div>
            <LeadForm
              productId={productId}
              institutionId={institutionId}
              productName={productName}
              onClose={() => setOpen(false)}
            />
          </div>
        </div>
      )}
    </>
  )
}
