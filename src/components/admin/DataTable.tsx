'use client'

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

export interface Column<T> {
  key: keyof T | string
  label: string
  render?: (row: T) => React.ReactNode
}

interface Props<T extends object> {
  columns: Column<T>[]
  data: T[]
  onEdit?: (row: T) => void
  onDelete?: (row: T) => void
  keyField?: keyof T
}

export default function DataTable<T extends object>({
  columns, data, onEdit, onDelete, keyField = 'id' as keyof T,
}: Props<T>) {
  if (data.length === 0) {
    return (
      <div className="text-center py-12 text-slate-400 border border-dashed border-slate-200 rounded-lg">
        Ma&apos;lumot topilmadi
      </div>
    )
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-slate-100">
      <Table>
        <TableHeader>
          <TableRow className="bg-slate-50">
            {columns.map((col) => (
              <TableHead key={String(col.key)} className="font-semibold text-slate-600 text-xs uppercase tracking-wide">
                {col.label}
              </TableHead>
            ))}
            {(onEdit || onDelete) && <TableHead className="w-24">Amallar</TableHead>}
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((row) => (
            <TableRow key={String((row as Record<string, unknown>)[keyField as string])} className="hover:bg-slate-50">
              {columns.map((col) => (
                <TableCell key={String(col.key)} className="text-sm text-slate-700">
                  {col.render
                    ? col.render(row)
                    : String((row as Record<string, unknown>)[col.key as string] ?? '')}
                </TableCell>
              ))}
              {(onEdit || onDelete) && (
                <TableCell>
                  <div className="flex gap-1">
                    {onEdit && (
                      <Button size="sm" variant="ghost" className="h-7 text-xs" onClick={() => onEdit(row)}>
                        Tahrir
                      </Button>
                    )}
                    {onDelete && (
                      <Button size="sm" variant="ghost" className="h-7 text-xs text-red-500 hover:text-red-600" onClick={() => onDelete(row)}>
                        O&apos;chir
                      </Button>
                    )}
                  </div>
                </TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

export { Badge }
