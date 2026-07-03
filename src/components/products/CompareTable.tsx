'use client'

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'

const ROWS = [
  { label: 'Muassasa', values: ['Ipak Yo\'li Bank', 'Agrobank'] },
  { label: 'Shartnoma turi', values: ['Murabaha', 'Ijarah'] },
  { label: 'Foyda stavkasi', values: ['18% – 24%', '20% – 26%'] },
  { label: 'Muddat', values: ['12 – 120 oy', '6 – 60 oy'] },
  { label: 'Min. miqdor', values: ['50 mln so\'m', '100 mln so\'m'] },
  { label: 'Mijoz turi', values: ['Jismoniy', 'Yuridik'] },
]

export default function CompareTable() {
  return (
    <div className="overflow-x-auto rounded-lg border border-slate-100">
      <Table>
        <TableHeader>
          <TableRow className="bg-slate-50">
            <TableHead className="w-40 text-slate-600 font-semibold">Parametr</TableHead>
            <TableHead className="text-center">
              <Badge className="bg-emerald-100 text-emerald-700">Mahsulot 1</Badge>
            </TableHead>
            <TableHead className="text-center">
              <Badge className="bg-teal-100 text-teal-700">Mahsulot 2</Badge>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {ROWS.map((row) => (
            <TableRow key={row.label} className="hover:bg-slate-50">
              <TableCell className="font-medium text-slate-600 text-sm">{row.label}</TableCell>
              {row.values.map((v, i) => (
                <TableCell key={i} className="text-center text-sm text-slate-800">{v}</TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <p className="text-xs text-slate-400 p-3 border-t border-slate-100">
        * Namunali ma&apos;lumotlar. To&apos;liq ro&apos;yxat uchun mahsulotlar sahifasiga o&apos;ting.
      </p>
    </div>
  )
}
