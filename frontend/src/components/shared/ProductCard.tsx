'use client'

import React from 'react'
import { Share2, Heart } from 'lucide-react'
import Image from 'next/image'
import { useCart } from '@/providers/cart-provider'
import { 
  Card, 
  CardContent, 
  CardHeader 
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface ProductProps {
  product: {
    id: string | number
    name: string
    subtitle: string
    price: string | number
    oldPrice?: string | number | null
    image: string
    description?: string
    badge?: {
      type: 'sale' | 'new'
      text: string
    } | null
  }
  viewMode?: 'grid' | 'list'
}

export function ProductCard({ product, viewMode = 'grid' }: ProductProps) {
  const { addToCart } = useCart()

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addToCart(product as any, 1, { selectedWeight: '1kg', selectedFlavour: 'Natural' })
  }

  const isList = viewMode === 'list'

  return (
    <Card className={cn(
      "group overflow-hidden transition-all duration-300 hover:shadow-xl border border-gray-100 bg-[#F4F5F7] h-full flex",
      isList ? "flex-row sm:h-[220px]" : "flex-col"
    )}>
      <CardHeader className={cn("p-0 relative shrink-0 bg-white", isList ? "w-1/3 sm:w-[220px]" : "w-full")}>
        {/* Badge */}
        {product.badge && (
          <div className={`absolute top-2 right-2 md:top-4 md:right-4 z-10 px-2 py-1 md:w-12 md:h-12 rounded-full flex items-center justify-center font-bold text-[10px] md:text-xs text-white ${product.badge.type === 'sale' ? 'bg-[#E97171]' : 'bg-[#2EC4B6]'}`}>
            {product.badge.text}
          </div>
        )}

        {/* Image Container */}
        <div className={cn("relative bg-white overflow-hidden w-full h-full", isList ? "aspect-[4/5] sm:aspect-square" : "aspect-[4/5]")}>
          <Image 
            src={product.image} 
            alt={product.name} 
            fill
            className="object-contain p-4 md:p-6 group-hover:scale-105 transition-transform duration-500"
          />
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center space-y-2 md:space-y-4">
            <Button 
              onClick={handleAddToCart}
              variant="secondary"
              className="px-4 py-2 md:px-8 md:py-6 font-bold text-xs md:text-sm bg-white text-primary hover:bg-primary hover:text-white transition-all duration-300 rounded-none w-10/12 sm:w-[160px]"
            >
              Add to cart
            </Button>
            
            <div className="flex items-center space-x-6 text-white font-semibold text-sm hidden sm:flex">
              <Button variant="ghost" size="sm" className="text-white hover:text-white hover:bg-transparent flex items-center space-x-1 p-0">
                <Share2 size={14} />
                <span>Share</span>
              </Button>
              <Button variant="ghost" size="sm" className="text-white hover:text-white hover:bg-transparent flex items-center space-x-1 p-0">
                <Heart size={14} />
                <span>Like</span>
              </Button>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className={cn("bg-[#F4F5F7] flex-grow flex flex-col justify-center", isList ? "p-4 sm:p-8" : "p-4 md:p-6")}>
        <h3 className={cn("font-bold text-[#3A3A3A] mb-1 line-clamp-2", isList ? "text-lg sm:text-2xl" : "text-sm sm:text-lg md:text-xl")}>{product.name}</h3>
        <p className={cn("text-gray-500 font-medium mb-3", isList ? "text-xs sm:text-sm line-clamp-2" : "text-[10px] sm:text-xs md:text-sm line-clamp-1")}>{product.subtitle}</p>
        
        {isList && product.description && (
          <p className="text-gray-600 text-sm mb-4 line-clamp-2 hidden sm:block">
            {product.description}
          </p>
        )}

        <div className={cn("flex mt-auto", isList ? "pt-4" : "pt-2 md:pt-4")}>
          <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-3">
            <span className={cn("font-bold text-[#3A3A3A]", isList ? "text-xl sm:text-2xl" : "text-base md:text-xl")}>₹ {product.price}</span>
            {product.oldPrice && (
              <span className="text-[#B0B0B0] line-through text-[10px] sm:text-sm mt-1 sm:mt-0">₹ {product.oldPrice}</span>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
