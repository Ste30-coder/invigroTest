'use client'

import React, { useState } from 'react'
import { useRouter } from "next/navigation"
import { Star, Minus, Plus, Share2, Link2, Send } from 'lucide-react'
import { useCart } from '@/providers/cart-provider'
import type { Product } from '@/lib/data/products'
import { Button } from '@/components/ui/button'

interface ProductInfoProps {
  product: Product
}

export function ProductInfo({ product }: ProductInfoProps) {
  const router = useRouter()
  const { addToCart, openCart, closeCart } = useCart()
  const [selectedWeight, setSelectedWeight] = useState(product.weightOptions[0])
  const [selectedFlavour, setSelectedFlavour] = useState(product.flavours[0])
  const [quantity, setQuantity] = useState(1)

  return (
    <div className="flex flex-col">
      <h1 className="text-4xl font-bold text-black mb-2">{product.name}</h1>
      <p className="text-2xl font-bold text-gray-400 mb-4">Rs. {product.price}</p>

      <div className="flex items-center gap-4 mb-6">
        <div className="flex text-brand-yellow">
          {Array(5).fill(0).map((_, i) => (
            <Star key={i} size={18} fill={i < product.rating ? "currentColor" : "none"} />
          ))}
        </div>
        <div className="h-6 w-[1px] bg-gray-300"></div>
        <span className="text-xs text-gray-400">{product.reviews} Customer Review</span>
      </div>

      <p className="text-sm leading-relaxed text-black max-w-[420px] mb-8">
        {product.description}
      </p>

      {/* Selection Options */}
      <div className="space-y-6 mb-8 text-black">
        <div>
          <p className="text-xs text-gray-400 uppercase font-bold tracking-widest mb-3">Select Weight</p>
          <div className="flex gap-4">
            {product.weightOptions.map(w => (
              <Button
                key={w}
                variant={selectedWeight === w ? 'default' : 'secondary'}
                onClick={() => setSelectedWeight(w)}
                className={`px-5 py-2 h-10 rounded-lg text-sm font-bold transition-all ${selectedWeight === w ? 'bg-primary text-white' : 'bg-brand-cream text-black hover:bg-primary/20'}`}
              >
                {w}
              </Button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs text-gray-400 uppercase font-bold tracking-widest mb-3">Choose Flavour</p>
          <div className="flex gap-4">
            {product.flavours.map(f => (
              <Button
                key={f}
                variant={selectedFlavour === f ? 'default' : 'secondary'}
                onClick={() => setSelectedFlavour(f)}
                className={`px-5 py-2 h-10 rounded-lg text-sm font-bold transition-all ${selectedFlavour === f ? 'bg-primary text-white' : 'bg-[#F9F1E7] text-black hover:bg-primary/20'}`}
              >
                {f}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-4 mb-4">
        <div className="flex items-center border border-gray-400 rounded-xl px-4 h-12 text-black">
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setQuantity(Math.max(1, quantity - 1))}><Minus size={16} /></Button>
          <span className="mx-6 font-bold">{quantity}</span>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setQuantity(quantity + 1)}><Plus size={16} /></Button>
        </div>
        <Button
          variant="outline"
          onClick={() => {
            addToCart(product, quantity, { selectedWeight, selectedFlavour })
            openCart()
          }}
          className="flex-grow border border-black rounded-xl h-12 font-semibold transition-all hover:bg-black hover:text-white text-black"
        >
          Add to Cart
        </Button>
      </div>

      <Button
        onClick={() => {
          addToCart(product, quantity, { selectedWeight, selectedFlavour })
          openCart()
        }}
        className="w-full bg-primary text-white rounded-xl h-12 font-bold text-base mb-8 transition-all shadow-lg hover:bg-brand-maroon-dark"
      >
        Buy Now
      </Button>

      <div className="border-t border-gray-200 pt-8 flex items-center gap-6">
        <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Share:</span>
        <div className="flex gap-4 text-black">
          <Share2 size={20} className="cursor-pointer hover:text-primary transition-colors" />
          <Link2 size={20} className="cursor-pointer hover:text-primary transition-colors" />
          <Send size={20} className="cursor-pointer hover:text-primary transition-colors" />
        </div>
      </div>
    </div>
  )
}
