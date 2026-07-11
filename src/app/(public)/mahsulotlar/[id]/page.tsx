import { notFound } from 'next/navigation'
import { getProductById } from '@/lib/data'
import MahsulotDetailClient from './MahsulotDetailClient'

type Props = { params: Promise<{ id: string }> }

export default async function MahsulotDetailPage({ params }: Props) {
  const { id } = await params
  const product = await getProductById(id)

  if (!product) notFound()

  return <MahsulotDetailClient product={product} />
}
