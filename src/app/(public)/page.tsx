import { getFeaturedProducts, getInstitutionCount, getProductCount } from '@/lib/data'
import HomeClient from './HomeClient'

export const revalidate = 60

export default async function HomePage() {
  const [featuredProducts, institutionCount, productCount] = await Promise.all([
    getFeaturedProducts(6),
    getInstitutionCount(),
    getProductCount(),
  ])

  return (
    <HomeClient
      featuredProducts={featuredProducts}
      institutionCount={institutionCount}
      productCount={productCount}
    />
  )
}
