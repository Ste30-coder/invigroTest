'use client'

import React from 'react'
import { HeroSection } from '@/modules/home/components/HeroSection'
import { BenefitsStrip } from '@/modules/home/components/BenefitsStrip'
import { CategorySection } from '@/modules/home/components/CategorySection'
import { FeaturedProductsSection } from '@/modules/home/components/FeaturedProductsSection'
import { TestimonialsSection } from '@/modules/home/components/TestimonialsSection'
import { WholesaleSection } from '@/modules/home/components/WholesaleSection'
import { DualPromoSection } from '@/modules/home/components/DualPromoSection'
import { PartnerPromoCard } from '@/modules/home/components/PartnerPromoCard'
import { LatestNewsSection } from '@/modules/home/components/LatestNewsSection'
import { ALL_PRODUCTS } from '@/lib/data/products'

export default function HomePage() {
  return (
    <div className="bg-white">
      <HeroSection />
      <BenefitsStrip />
      <CategorySection />
      <FeaturedProductsSection products={ALL_PRODUCTS.slice(0, 8)} />
      <TestimonialsSection />
      <WholesaleSection />
      <DualPromoSection />
      <PartnerPromoCard />
      <LatestNewsSection />
    </div>
  )
}
