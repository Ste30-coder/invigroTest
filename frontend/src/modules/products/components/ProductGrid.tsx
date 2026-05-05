'use client'

import { AlertCircle, PackageSearch } from 'lucide-react'
import { useProductList } from '../hooks/use-product-queries'
import { ProductCard } from './ProductCard'
import { ProductCardSkeleton } from './ProductCardSkeleton'
import { StateMessage } from '@/components/state-message'

// Client Component — uses the useProductList hook to read from the React Query cache.
// On initial SSR load, data is already hydrated so isLoading is false immediately.
// Skeletons only show on client-side filter changes or cache misses.
export function ProductGrid() {
  const { data, isLoading, error } = useProductList()

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <StateMessage
        icon={AlertCircle}
        title="Something went wrong"
        description="We couldn't load products right now. Please try again."
      />
    )
  }

  if (!data || data.products.length === 0) {
    return (
      <StateMessage
        icon={PackageSearch}
        title="No products found"
        description="Check back later or adjust your filters."
      />
    )
  }

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
      {data.products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
