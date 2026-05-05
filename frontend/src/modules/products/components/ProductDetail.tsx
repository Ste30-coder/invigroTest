'use client'

import Image from 'next/image'
import { AlertCircle } from 'lucide-react'
import { useProduct } from '../hooks/use-product-queries'
import { StateMessage } from '@/components/state-message'
import { Skeleton } from '@/components/ui/skeleton'

// TODO: move to @invigro/shared/utils as formatCurrency() once we add more modules.
function formatPrice(paise: number) {
  return `₹${(paise / 100).toLocaleString('en-IN')}`
}

// Client Component — reads from the React Query cache hydrated by the server page.
// On initial SSR load, data is already hydrated so isLoading is false immediately.
// Interactive bits (variant selector, qty, add-to-cart) will live alongside this in the same tree.
export function ProductDetail({ slug }: { slug: string }) {
  const { data: product, isLoading, error } = useProduct(slug)

  if (isLoading) return <ProductDetailSkeleton />

  if (error || !product) {
    return (
      <StateMessage
        icon={AlertCircle}
        title="Something went wrong"
        description="We couldn't load this product right now. Please try again."
      />
    )
  }

  const firstVariant = product.variants[0]
  const image = product.images[0]
  const hasDiscount =
    firstVariant.discountedPrice !== null && firstVariant.discountedPrice < firstVariant.mrp

  return (
    <div className="grid gap-8 md:grid-cols-2">
      {image && (
        <div className="relative aspect-square overflow-hidden rounded-lg bg-muted">
          <Image
            src={image}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(min-width: 768px) 50vw, 100vw"
            priority
          />
        </div>
      )}
      <div className="space-y-6">
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight">{product.name}</h1>
          <p className="text-muted-foreground">{product.description}</p>
        </div>
        <div className="flex items-baseline gap-3">
          <span className="text-3xl font-semibold">
            {formatPrice(firstVariant.discountedPrice ?? firstVariant.price)}
          </span>
          {hasDiscount && (
            <span className="text-lg text-muted-foreground line-through">
              {formatPrice(firstVariant.mrp)}
            </span>
          )}
        </div>
        {product.ingredients && (
          <section className="space-y-2">
            <h2 className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
              Ingredients
            </h2>
            <p className="text-sm leading-relaxed">{product.ingredients}</p>
          </section>
        )}
      </div>
    </div>
  )
}

function ProductDetailSkeleton() {
  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Skeleton className="aspect-square w-full rounded-lg" />
      <div className="space-y-4">
        <Skeleton className="h-8 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
        <Skeleton className="h-10 w-32" />
      </div>
    </div>
  )
}
