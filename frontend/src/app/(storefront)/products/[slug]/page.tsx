import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { dehydrate, HydrationBoundary } from '@tanstack/react-query'
import { ApiError } from '@/lib/api/client'
import { productQueryOptions } from '@/lib/api/products'
import { getQueryClient } from '@/lib/get-query-client'
import { ProductDetail } from '@/modules/products/components/ProductDetail'

type PageProps = {
  params: Promise<{ slug: string }>
}

// generateMetadata runs in parallel with the page render. Next.js auto-dedupes
// native fetch() calls with the same URL within a single request, so calling
// the same queryFn here + in the page below = ONE network call.
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const queryClient = getQueryClient()

  try {
    const product = await queryClient.fetchQuery(productQueryOptions(slug))
    return {
      title: product.seoMetaTitle ?? product.name,
      description: product.seoMetaDescription ?? product.description,
      openGraph: product.seoOgImage ? { images: [product.seoOgImage] } : undefined,
    }
  } catch {
    return { title: 'Product not found' }
  }
}

// Server Component — SSR prefetch + hydrate pattern for a single product.
// 1. Fetch the product on the server. If it 404s, call notFound() (renders not-found.tsx).
// 2. Dehydrate the populated cache and pass it to HydrationBoundary.
// 3. ProductDetail (Client Component) reads from the hydrated cache via useProduct(slug) — no refetch.
export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params
  const queryClient = getQueryClient()

  try {
    await queryClient.fetchQuery(productQueryOptions(slug))
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) notFound()
    throw err
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ProductDetail slug={slug} />
    </HydrationBoundary>
  )
}
