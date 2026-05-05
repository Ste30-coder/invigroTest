import { notFound } from 'next/navigation'
import { ProductDetailView } from '@/modules/products/views/ProductDetailView'
import { ALL_PRODUCTS } from '@/lib/data/products'

interface Props {
  params: Promise<{ id: string }>
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params
  const product = ALL_PRODUCTS.find(p => p.id === parseInt(id))

  if (!product) {
    notFound()
  }

  return <ProductDetailView product={product} />
}

export async function generateStaticParams() {
  return ALL_PRODUCTS.map((p) => ({
    id: p.id.toString(),
  }))
}
