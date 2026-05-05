'use client'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'

interface ProductGalleryProps {
  gallery: string[]
  productName: string
}

import { Button } from '@/components/ui/button'

export function ProductGallery({ gallery, productName }: ProductGalleryProps) {
  const [mainImage, setMainImage] = useState(gallery[0])

  useEffect(() => {
    setMainImage(gallery[0])
  }, [gallery])

  return (
    <div className="flex flex-col md:flex-row gap-4 md:gap-8 h-auto lg:h-[600px]">
      {/* Thumbnails */}
      <div className="flex md:flex-col gap-4 order-2 md:order-1 flex-shrink-0">
        {gallery.map((img, idx) => (
          <Button 
            key={idx} 
            variant="ghost"
            className={`w-20 h-20 rounded-lg overflow-hidden cursor-pointer border-2 transition-all p-2 flex items-center justify-center relative hover:bg-transparent ${mainImage === img ? 'border-primary bg-white' : 'border-transparent bg-brand-cream hover:border-primary/50'}`}
            onClick={() => setMainImage(img)}
          >
            <Image src={img} alt="" fill className="object-contain p-1" />
          </Button>
        ))}
      </div>
      
      {/* Main Image Container */}
      <div className="flex-grow bg-brand-cream rounded-2xl flex items-center justify-center p-4 md:p-12 relative overflow-hidden h-[400px] md:h-full order-1 md:order-2">
        <Image 
          src={mainImage} 
          alt={productName} 
          fill 
          className="object-contain p-8 drop-shadow-2xl transition-all duration-500" 
        />
      </div>
    </div>
  )
}
