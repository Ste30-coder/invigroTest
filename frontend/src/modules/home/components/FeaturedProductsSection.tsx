'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { ProductCard } from '@/components/shared/ProductCard'
import { Button } from '@/components/ui/button'

interface FeaturedProductsSectionProps {
  products: any[]
}

export function FeaturedProductsSection({ products = [] }: FeaturedProductsSectionProps) {
  const [activeTab, setActiveTab] = useState('best-sellers')

  return (
    <section className="py-24 bg-white border-t border-gray-50">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8">
        <h2 className="text-3xl font-bold text-center mb-10 text-black">Featured</h2>
        <div className="flex justify-center gap-4 mb-16">
          <Button 
            onClick={() => setActiveTab('best-sellers')}
            variant={activeTab === 'best-sellers' ? 'default' : 'outline'}
            className={`px-8 py-6 rounded text-sm font-bold transition-all ${activeTab === 'best-sellers' ? 'bg-primary text-white border-primary' : 'bg-white text-black border-gray-300 hover:bg-gray-50'}`}
          >
            Best Sellers
          </Button>
          <Button 
            onClick={() => setActiveTab('new-arrivals')}
            variant={activeTab === 'new-arrivals' ? 'default' : 'outline'}
            className={`px-8 py-6 rounded text-sm font-bold transition-all ${activeTab === 'new-arrivals' ? 'bg-primary text-white border-primary' : 'bg-white text-black border-gray-300 hover:bg-gray-50'}`}
          >
            New Arrivals
          </Button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 mb-16">
           {products?.map(p => (
             <ProductCard key={p.id} product={p} />
           ))}
        </div>

        <div className="text-center">
          <Button asChild variant="outline" className="inline-block border-primary text-primary px-16 py-6 h-auto rounded font-bold hover:bg-primary hover:text-white transition-all text-sm uppercase tracking-widest">
            <Link href="/shop">Show More</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
