import type { Metadata } from 'next'
import { dehydrate, HydrationBoundary } from '@tanstack/react-query'
import { getQueryClient } from '@/lib/get-query-client'
import { productsQueryOptions } from '@/lib/api/products'
import { ProductListView } from '@/modules/products/views/ProductListView'

export const metadata: Metadata = {
  title: 'Products',
  description: 'Browse our full range of premium dog food.',
}

// Server Component — the SSR prefetch + hydrate pattern.
// 1. Create a fresh QueryClient for this request (per-request via React.cache).
// 2. Prefetch the products query on the server using the SAME queryOptions the client hook uses.
// 3. Dehydrate the cache and pass it to HydrationBoundary.
// 4. When the client hydrates, useProductList() gets a cache HIT — no loading spinner, no refetch.
export default async function ProductsPage() {
  const queryClient = getQueryClient()

  await queryClient.prefetchQuery(productsQueryOptions())

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ProductListView />
    </HydrationBoundary>
  )
}
