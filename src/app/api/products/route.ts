import { NextResponse } from 'next/server'
import { getProducts } from '@/lib/data'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get('category')
  const contractType = searchParams.get('contract_type')
  const clientTarget = searchParams.get('target_client')

  let data = await getProducts()

  if (category) data = data.filter(p => p.category === category)
  if (contractType) data = data.filter(p => p.contract_type === contractType)
  if (clientTarget) data = data.filter(p => p.target_client === clientTarget)

  return NextResponse.json({ data })
}
