import ProductDetailClient from './ProductDetailClient'

export async function generateStaticParams() {
  const { products } = await import('@/lib/productData.json')
  return products.map((product: { id: string }) => ({ id: product.id }))
}

export default function ProductDetailPage() {
  return <ProductDetailClient />
}
