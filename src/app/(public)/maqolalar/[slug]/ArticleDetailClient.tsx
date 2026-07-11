'use client'

import Link from 'next/link'
import type { ReactNode } from 'react'
import { Badge } from '@/components/ui/badge'
import { useLocalize } from '@/lib/script-context'
import type { Article } from '@/lib/types'

function parseTableRow(line: string): string[] {
  return line.replace(/^\|/, '').replace(/\|$/, '').split('|').map(cell => cell.trim())
}

const isTableSeparator = (line: string) => /^\|[\s\-:|]+\|$/.test(line)

function renderTable(lines: string[], key: number) {
  const [headerLine, , ...bodyLines] = lines
  const header = parseTableRow(headerLine)
  const rows = bodyLines.map(parseTableRow)
  return (
    <table key={key} className="w-full text-sm my-4 border-collapse">
      <thead>
        <tr className="border-b border-slate-200">
          {header.map((cell, i) => (
            <th key={i} className="text-left font-semibold text-slate-700 py-2 pr-4">{cell}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i} className="border-b border-slate-100">
            {row.map((cell, j) => (
              <td key={j} className="text-slate-600 py-2 pr-4">{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function renderContent(text: string) {
  const lines = text.split('\n')
  const nodes: ReactNode[] = []

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]

    if (line.startsWith('|')) {
      const tableLines: string[] = []
      while (i < lines.length && lines[i].startsWith('|')) {
        tableLines.push(lines[i])
        i++
      }
      i--
      if (tableLines.length >= 2 && isTableSeparator(tableLines[1])) {
        nodes.push(renderTable(tableLines, i))
      }
      continue
    }

    if (line.startsWith('**') && line.endsWith('**')) {
      nodes.push(<h3 key={i} className="font-semibold text-slate-800 mt-5 mb-2">{line.slice(2, -2)}</h3>)
    } else if (line.startsWith('- ')) {
      nodes.push(<li key={i} className="ml-4 text-slate-600 list-disc">{line.slice(2).replace(/\*\*(.*?)\*\*/g, '$1')}</li>)
    } else if (line === '') {
      nodes.push(<br key={i} />)
    } else {
      nodes.push(<p key={i} className="text-slate-600 leading-relaxed">{line.replace(/\*\*(.*?)\*\*/g, '$1')}</p>)
    }
  }

  return nodes
}

export default function ArticleDetailClient({ article }: { article: Article }) {
  const t = useLocalize()

  return (
    <main className="mx-auto max-w-3xl px-4 sm:px-6 py-10">
      <div className="mb-2">
        <Link href="/maqolalar" className="text-sm text-slate-400 hover:text-emerald-600">← {t('Maqolalar')}</Link>
      </div>
      <div className="flex items-center gap-2 mb-4 mt-4">
        {article.tag && <Badge variant="outline" className="text-emerald-600 border-emerald-200">{t(article.tag)}</Badge>}
        <span className="text-xs text-slate-400">{new Date(article.created_at).toLocaleDateString('uz')}</span>
      </div>
      <h1 className="text-3xl font-bold text-slate-900 mb-8 leading-snug">{t(article.title_uz)}</h1>
      <div className="prose-sm space-y-1">
        {renderContent(t(article.content_uz))}
      </div>
      <div className="mt-10 pt-8 border-t border-slate-100">
        <p className="text-sm text-slate-500 mb-4">{t("Qo'shimcha savollar yoki maqola bo'yicha fikrlar?")}</p>
        <Link href="/aloqa" className="text-sm text-emerald-600 hover:underline font-medium">{t("Biz bilan bog'laning")} →</Link>
      </div>
    </main>
  )
}
