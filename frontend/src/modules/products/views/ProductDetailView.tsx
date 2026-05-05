import React from 'react'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { ProductGallery } from '../components/ProductGallery'
import { ProductInfo } from '../components/ProductInfo'
import { ProductTabs } from '../components/ProductTabs'
import { ProductCard } from '@/components/shared/ProductCard'
import { ALL_PRODUCTS, type Product } from '@/lib/data/products'

interface ProductDetailViewProps {
  product: Product
}

export function ProductDetailView({ product }: ProductDetailViewProps) {
  const relatedProducts = ALL_PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4)

  return (
    <div className="bg-white">
      {/* Breadcrumb Strip */}
      <div className="bg-brand-cream py-6">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 flex items-center text-sm text-gray-400">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight size={16} className="mx-2 text-black" />
          <Link href="/shop" className="hover:text-primary transition-colors">Shop</Link>
          <ChevronRight size={16} className="mx-2 text-black" />
          <div className="h-6 w-[1px] bg-gray-400 mx-4"></div>
          <span className="text-black font-semibold">{product.name}</span>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-12">
        {/* Main Product Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 mb-24 items-start">
          <ProductGallery gallery={product.gallery || [product.image]} productName={product.name} />
          <ProductInfo product={product} />
        </div>

        <ProductTabs product={product} />

        {/* Related Products */}
        <div className="py-24">
          <h2 className="text-4xl font-bold text-center mb-16 text-black">Related Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {relatedProducts.map(p => (
              <Link key={p.id} href={`/product/${p.id}`}>
                <ProductCard product={p} />
              </Link>
            ))}
          </div>
          <div className="text-center">
            <Link href="/shop" className="bg-primary text-white px-20 py-4 rounded-lg font-bold hover:shadow-lg transition-all inline-block">
              Show More
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
