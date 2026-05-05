import { Product } from '@/lib/data/products'

export interface ShopFilters {
  category?: string
  lifeStage?: string
  weight?: string
  priceRange?: [number, number]
  rating?: number
}

export type SortOption = 'best-selling' | 'newest' | 'price-asc' | 'price-desc' | 'name-asc'

export function filterProducts(products: Product[], filters: ShopFilters): Product[] {
  return products.filter((product) => {
    // Category match
    if (filters.category && product.category !== filters.category) {
      return false
    }

    // Life Stage match (derived from subtitle for demo purposes)
    if (filters.lifeStage) {
      const stage = filters.lifeStage.toLowerCase()
      if (stage === 'puppy/kitten' && !product.subtitle.toLowerCase().includes('puppy') && !product.subtitle.toLowerCase().includes('kitten')) {
        return false
      }
      if (stage === 'adult' && !product.subtitle.toLowerCase().includes('adult')) {
        return false
      }
      if (stage === 'senior' && !product.subtitle.toLowerCase().includes('senior')) {
        return false
      }
    }

    // Weight match
    if (filters.weight && !product.subtitle.includes(filters.weight) && !product.weightOptions?.includes(filters.weight)) {
      return false
    }

    // Price Range match
    if (filters.priceRange) {
      const [min, max] = filters.priceRange
      if (product.price < min || product.price > max) {
        return false
      }
    }

    // Rating match
    if (filters.rating && product.rating < filters.rating) {
      return false
    }

    return true
  })
}

export function sortProducts(products: Product[], sortBy: SortOption): Product[] {
  // Create a copy to avoid mutating the original array
  const sorted = [...products]

  return sorted.sort((a, b) => {
    switch (sortBy) {
      case 'price-asc':
        return a.price - b.price
      case 'price-desc':
        return b.price - a.price
      case 'name-asc':
        return a.name.localeCompare(b.name)
      case 'newest':
        // Assuming products with 'new' badge are newer, or just mock it by ID descending
        const aNew = a.badge?.type === 'new' ? 1 : 0
        const bNew = b.badge?.type === 'new' ? 1 : 0
        if (aNew !== bNew) return bNew - aNew
        return b.id - a.id
      case 'best-selling':
      default:
        // Mock best selling by number of reviews or default order
        return (b.reviews || 0) - (a.reviews || 0)
    }
  })
}

export function paginateProducts(products: Product[], page: number, perPage: number): Product[] {
  const start = (page - 1) * perPage
  const end = start + perPage
  return products.slice(start, end)
}
