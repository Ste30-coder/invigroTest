'use client'

import { useQuery } from '@tanstack/react-query'
import {
  productQueryOptions,
  productsQueryOptions,
  type ProductListParams,
} from '@/lib/api/products'

// React Query wrappers for product reads. Both use the same queryOptions as the
// SSR prefetch in their respective pages, so server-prefetched data hydrates
// into the hook on the client (cache hit, no refetch).

// PLP — list of product cards with pagination.
export function useProductList(params: ProductListParams = {}) {
  return useQuery(productsQueryOptions(params))
}

// PDP — single product detail by slug.
export function useProduct(slug: string) {
  return useQuery(productQueryOptions(slug))
}
