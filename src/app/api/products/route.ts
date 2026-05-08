import { products } from '@/lib/productData.json'

export const dynamic = 'force-static'


export async function GET() {
  return Response.json(products)
}

export async function POST(request: Request) {
  const data = await request.json()
  const product = products.find((p) => p.id === data.id)
  if (!product) {
    return Response.json({ error: 'Product not found' }, { status: 404 })
  }
  return Response.json(product)
}
