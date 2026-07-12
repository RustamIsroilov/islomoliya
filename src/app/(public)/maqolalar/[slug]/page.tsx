import { notFound } from 'next/navigation'
import { getArticleBySlug } from '@/lib/data'
import ArticleDetailClient from './ArticleDetailClient'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const article = await getArticleBySlug(slug)
  if (!article) return {}
  return {
    title: `${article.title_uz} | islomoliya.uz`,
    description: article.content_uz.slice(0, 160).replace(/[*#|]/g, ''),
  }
}

export default async function MaqolalarDetailPage({ params }: Props) {
  const { slug } = await params
  const article = await getArticleBySlug(slug)
  if (!article) notFound()

  return <ArticleDetailClient article={article} />
}
