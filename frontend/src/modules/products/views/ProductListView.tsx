import { ProductGrid } from '../components/ProductGrid'

// Server Component — just composition.
// ProductGrid is the 'use client' boundary where React Query runs.
export function ProductListView() {
  return (
    <div className="space-y-6 py-8">
      <h1 className="text-3xl font-bold tracking-tight">Products</h1>
      <ProductGrid />
    </div>
  )
}
