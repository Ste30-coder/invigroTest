import React from 'react'
import { HeroSection } from '../components/HeroSection'
import { BenefitsStrip } from '../components/BenefitsStrip'
import { CategorySection } from '../components/CategorySection'
import { FeaturedProductsSection } from '../components/FeaturedProductsSection'
import { TestimonialsSection } from '../components/TestimonialsSection'
import { WholesaleSection } from '../components/WholesaleSection'
import { DualPromoSection } from '../components/DualPromoSection'
import { PartnerPromoCard } from '../components/PartnerPromoCard'
import { LatestNewsSection } from '../components/LatestNewsSection'
import { PRODUCTS } from '@/lib/data/products'

export function HomeView() {
  return (
    <main>
      <HeroSection />
      <BenefitsStrip />
      <CategorySection />
      <FeaturedProductsSection products={PRODUCTS} />
      <TestimonialsSection />
      <WholesaleSection />
      <DualPromoSection />
      <PartnerPromoCard />
      <LatestNewsSection />
    </main>
  )
}
