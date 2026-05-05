import Image from 'next/image'
import Link from 'next/link'
import type { ProductCard as ProductCardType } from '@invigro/shared'
import { Card, CardContent } from '@/components/ui/card'

// TODO: move to @invigro/shared/utils as formatCurrency() once we add more modules.
function formatPrice(paise: number) {
  return `₹${(paise / 100).toLocaleString('en-IN')}`
}

// Server Component. Pure presentation — no state, no hooks.
// Whole card is clickable via the stretched-link pattern: the link wraps ONLY
// the title (good for screen readers + SEO anchor text), but its ::after
// pseudo-element stretches to cover the card surface for a large tap target.
export function ProductCard({ product }: { product: ProductCardType }) {
  const firstVariant = product.variants[0]
  const image = product.images[0]
  const hasDiscount =
    firstVariant.discountedPrice !== null && firstVariant.discountedPrice < firstVariant.mrp

  return (
    <Card className="relative overflow-hidden transition hover:shadow-md">
      {image && (
        <div className="relative aspect-square bg-muted">
          <Image
            src={image}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(min-width: 768px) 25vw, 50vw"
          />
        </div>
      )}
      <CardContent className="space-y-2 p-4">
        <h3 className="line-clamp-2 text-sm font-medium">
          <Link
            href={`/products/${product.slug}`}
            className="after:absolute after:inset-0 hover:underline"
          >
            {product.name}
          </Link>
        </h3>
        <div className="flex items-baseline gap-2">
          <span className="text-lg font-semibold">
            {formatPrice(firstVariant.discountedPrice ?? firstVariant.price)}
          </span>
          {hasDiscount && (
            <span className="text-sm text-muted-foreground line-through">
              {formatPrice(firstVariant.mrp)}
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
