import { queryOptions } from '@tanstack/react-query'
import type { ProductDetail, ProductListResponse } from '@invigro/shared'
import { api } from './client'

export type ProductListParams = {
  page?: number
  pageSize?: number
}

// Raw fetchers — no caching logic. Called by queryOptions and SSR prefetch.
const fetchProducts = (params: ProductListParams) => {
  const searchParams = new URLSearchParams()
  if (params.page) searchParams.set('page', String(params.page))
  if (params.pageSize) searchParams.set('pageSize', String(params.pageSize))
  const query = searchParams.toString()
  return api<ProductListResponse>(`/products${query ? `?${query}` : ''}`)
}

const fetchProductBySlug = (slug: string) => api<ProductDetail>(`/products/${slug}`)

// Query options — ONE definition used by the hook (useQuery) and SSR (prefetchQuery).
// Keeps queryKey + queryFn co-located so they can't drift apart.
// 'list' / 'detail' in the key scopes cache entries so list refetches don't touch detail entries.
export const productsQueryOptions = (params: ProductListParams = {}) =>
  queryOptions({
    queryKey: ['products', 'list', params] as const,
    queryFn: () => fetchProducts(params),
  })

export const productQueryOptions = (slug: string) =>
  queryOptions({
    queryKey: ['products', 'detail', slug] as const,
    queryFn: () => fetchProductBySlug(slug),
  })
